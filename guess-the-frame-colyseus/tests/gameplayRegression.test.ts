import assert from 'assert';
import http from 'http';
import os from 'os';
import path from 'path';
import fs from 'fs';
import { Server, matchMaker } from 'colyseus';
import { WebSocketTransport } from '@colyseus/ws-transport';
import { Client } from 'colyseus.js';
import { TriviaRoom } from '../src/rooms/TriviaRoom';

const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
async function until(check: () => boolean, label: string) {
  const end = Date.now() + 5000;
  while (!check() && Date.now() < end) await wait(25);
  assert(check(), label);
}

async function run() {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'scoopcast-gameplay-'));
  process.env.DATABASE_PATH = path.join(temp, 'test.db');
  const server = new Server({ transport: new WebSocketTransport({ server: http.createServer() }) });
  server.define('trivia_room', TriviaRoom);
  await server.listen(3927);
  let host: any, guest: any;
  try {
    host = await new Client('ws://localhost:3927').create('trivia_room', {
      roomCode: 'REGR', name: 'Host', roundsByMode: { frames: 3, dialogue: 0, eyes: 0 }
    });
    guest = await new Client('ws://localhost:3927').joinById(host.id, { name: 'Guest' });
    host.onMessage('*', () => {});
    guest.onMessage('*', () => {});
    const room: any = matchMaker.getRoomById(host.id);
    await until(() => host.state.players?.size === 2, 'Both players synchronize');

    const token = guest.reconnectionToken;
    const id = guest.sessionId;
    guest.connection.transport.close();
    await until(() => room.state.players.get(id)?.connected === false, 'Lobby slot is retained');
    guest = await new Client('ws://localhost:3927').reconnect(token);
    guest.onMessage('*', () => {});
    await until(() => room.state.players.get(id)?.connected === true, 'Lobby reconnect succeeds');
    console.log('PASS lobby disconnect/reconnect');

    room.state.phase = 'playing';
    room.currentSecretAnswer = 'INCEPTION';
    room.roundStartTime = Date.now();
    room.state.timeRemaining = 30;
    host.send('pause_game');
    await until(() => room.state.isPaused, 'Pause accepted');
    guest.send('submit_guess', { text: 'INCEPTION' });
    guest.send('send_chat', { text: 'INCEPTION' });
    guest.send('request_hint');
    await wait(200);
    assert.equal(room.state.players.get(id).score, 0);
    assert.equal(room.state.players.get(id).hasUsedHint, false);
    assert.equal(room.state.currentRoundWinners.length, 0);
    host.send('pause_game');
    await until(() => !room.state.isPaused, 'Resume accepted');
    guest.send('submit_guess', { text: 'INCEPTION' });
    await until(() => room.state.players.get(id).score === 10, 'Scoring resumes');
    console.log('PASS pause blocks guesses, chat scoring and hints; resume restores scoring');

    room.state.players.forEach((p: any) => { p.score = 10; p.hasGuessedCorrectly = false; });
    room.state.phase = 'round_reveal';
    room.currentPlaylistIndex = room.currentPlaylist.length - 1;
    host.send('next_round');
    await until(() => room.state.phase === 'tie_breaker', 'Tie-breaker starts');
    const secret = room.currentSecretAnswer;
    guest.send('submit_guess', { text: secret });
    await until(() => room.state.phase === 'round_reveal', 'Tie-breaker answer accepted');
    assert(room.state.players.get(id).score > 10);
    assert(room.state.revealDeadline > Date.now());
    assert(room.state.timeRemaining > 0);
    host.send('next_round');
    await until(() => room.state.phase === 'game_over', 'Tie-breaker ends match');
    console.log('PASS tie-breaker displays playable phase, accepts answer and ends match');

    // A tie-breaker with no winner must also terminate rather than loop forever.
    room.state.phase = 'tie_breaker';
    room.state.players.forEach((p: any) => { p.score = 10; p.hasGuessedCorrectly = false; });
    room.state.currentRoundWinners.clear();
    room.finishRound();
    room.advanceNext();
    assert.equal(room.state.phase, 'game_over');
    console.log('PASS unanswered tie-breaker ends with shared result');

    host.send('rematch');
    await until(() => room.state.phase === 'lobby', 'Rematch returns lobby');
    guest.send('asset_progress', { progress: 100, status: 'error' });
    host.send('player_ready', { ready: true });
    await wait(100);
    host.send('start_game');
    await wait(150);
    assert.equal(room.state.phase, 'lobby');
    assert.equal(room.state.players.get(id).isReady, false);
    console.log('PASS failed media cannot mark player ready or start match');
  } finally {
    if (host) await host.leave();
    if (guest) await guest.leave();
    await server.gracefullyShutdown(false);
  }
}
run().then(() => process.exit(0)).catch(error => { console.error(error); process.exit(1); });
