import { DIALOGUE_CATALOG } from './dialogueCatalog';

export type MediaType = 'image' | 'dialogue' | 'eye';

export interface CatalogItem {
  id: string;
  category: 'frames' | 'dialogue' | 'eyes' | 'tie_breaker';
  type: MediaType;
  content: string;
  revealContent?: string;
  dialogue?: string;
  answer: string;
  year?: string;
  aliases?: string[];
  tag?: string;
  region?: 'hollywood' | 'bollywood' | 'regional' | 'international';
  actor?: string;
  character?: string;
  displayAnswer?: string;
}

export const CATALOG: CatalogItem[] = [
  // ── Guess The Frame (3169 Dynamic Cinema Frames) ──
  {
    id: "f_1",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/12%20Angry%20Men%20%281957%29%20-%20Frame%2001.webp",
    answer: "12 ANGRY MEN",
    year: "1957",
    tag: "classic"
  },
  {
    id: "f_2",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/12%20Angry%20Men%20%281957%29%20-%20Frame%2002.webp",
    answer: "12 ANGRY MEN",
    year: "1957",
    tag: "classic"
  },
  {
    id: "f_3",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/12%20Angry%20Men%20%281957%29%20-%20Frame%2003.webp",
    answer: "12 ANGRY MEN",
    year: "1957",
    tag: "classic"
  },
  {
    id: "f_4",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/12%20Angry%20Men%20%281957%29%20-%20Frame%2004.webp",
    answer: "12 ANGRY MEN",
    year: "1957",
    tag: "classic"
  },
  {
    id: "f_5",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/12%20Angry%20Men%20%281957%29%20-%20Frame%2005.webp",
    answer: "12 ANGRY MEN",
    year: "1957",
    tag: "classic"
  },
  {
    id: "f_6",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/12%20Angry%20Men%20%281957%29%20-%20Frame%2006.webp",
    answer: "12 ANGRY MEN",
    year: "1957",
    tag: "classic"
  },
  {
    id: "f_7",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/12%20Angry%20Men%20%281957%29%20-%20Frame%2007.webp",
    answer: "12 ANGRY MEN",
    year: "1957",
    tag: "classic"
  },
  {
    id: "f_8",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/12%20Angry%20Men%20%281957%29%20-%20Frame%2008.webp",
    answer: "12 ANGRY MEN",
    year: "1957",
    tag: "classic"
  },
  {
    id: "f_9",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/12%20Angry%20Men%20%281957%29%20-%20Frame%2009.webp",
    answer: "12 ANGRY MEN",
    year: "1957",
    tag: "classic"
  },
  {
    id: "f_10",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/12%20Angry%20Men%20%281957%29%20-%20Frame%2010.webp",
    answer: "12 ANGRY MEN",
    year: "1957",
    tag: "classic"
  },
  {
    id: "f_11",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/12%20Angry%20Men%20%281957%29%20-%20Frame%2011.webp",
    answer: "12 ANGRY MEN",
    year: "1957",
    tag: "classic"
  },
  {
    id: "f_12",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/12TH%20Fail%20%282023%29%20-%20Frame%2001.webp",
    answer: "12TH FAIL",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_13",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/12TH%20Fail%20%282023%29%20-%20Frame%2002.webp",
    answer: "12TH FAIL",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_14",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/12TH%20Fail%20%282023%29%20-%20Frame%2003.webp",
    answer: "12TH FAIL",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_15",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/2001%20-%20A%20Space%20Odyssey%20%281968%29%20-%20Frame%2001.webp",
    answer: "2001 - A SPACE ODYSSEY",
    year: "1968",
    tag: "classic"
  },
  {
    id: "f_16",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/2001%20-%20A%20Space%20Odyssey%20%281968%29%20-%20Frame%2002.webp",
    answer: "2001 - A SPACE ODYSSEY",
    year: "1968",
    tag: "classic"
  },
  {
    id: "f_17",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/2001%20-%20A%20Space%20Odyssey%20%281968%29%20-%20Frame%2003.webp",
    answer: "2001 - A SPACE ODYSSEY",
    year: "1968",
    tag: "classic"
  },
  {
    id: "f_18",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/2001%20-%20A%20Space%20Odyssey%20%281968%29%20-%20Frame%2004.webp",
    answer: "2001 - A SPACE ODYSSEY",
    year: "1968",
    tag: "classic"
  },
  {
    id: "f_19",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/2001%20-%20A%20Space%20Odyssey%20%281968%29%20-%20Frame%2005.webp",
    answer: "2001 - A SPACE ODYSSEY",
    year: "1968",
    tag: "classic"
  },
  {
    id: "f_20",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/2001%20-%20A%20Space%20Odyssey%20%281968%29%20-%20Frame%2006.webp",
    answer: "2001 - A SPACE ODYSSEY",
    year: "1968",
    tag: "classic"
  },
  {
    id: "f_21",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/2001%20-%20A%20Space%20Odyssey%20%281968%29%20-%20Frame%2007.webp",
    answer: "2001 - A SPACE ODYSSEY",
    year: "1968",
    tag: "classic"
  },
  {
    id: "f_22",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/2001%20-%20A%20Space%20Odyssey%20%281968%29%20-%20Frame%2008.webp",
    answer: "2001 - A SPACE ODYSSEY",
    year: "1968",
    tag: "classic"
  },
  {
    id: "f_23",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/2001%20-%20A%20Space%20Odyssey%20%281968%29%20-%20Frame%2009.webp",
    answer: "2001 - A SPACE ODYSSEY",
    year: "1968",
    tag: "classic"
  },
  {
    id: "f_24",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/2001%20-%20A%20Space%20Odyssey%20%281968%29%20-%20Frame%2011.webp",
    answer: "2001 - A SPACE ODYSSEY",
    year: "1968",
    tag: "classic"
  },
  {
    id: "f_25",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/24%20%282016%29%20-%20Frame%2001.webp",
    answer: "24",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_26",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/24%20%282016%29%20-%20Frame%2002.webp",
    answer: "24",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_27",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/24%20%282016%29%20-%20Frame%2003.webp",
    answer: "24",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_28",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/45%20%282025%29%20-%20Frame%2001.webp",
    answer: "45",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_29",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/45%20%282025%29%20-%20Frame%2002.webp",
    answer: "45",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_30",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/45%20%282025%29%20-%20Frame%2003.webp",
    answer: "45",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_31",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/83%20%282021%29%20-%20Frame%2001.webp",
    answer: "83",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_32",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/A%20Clockwork%20Orange%20%281971%29%20-%20Frame%2005.webp",
    answer: "A CLOCKWORK ORANGE",
    year: "1971",
    tag: "classic"
  },
  {
    id: "f_33",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/A%20Clockwork%20Orange%20%281971%29%20-%20Frame%2006.webp",
    answer: "A CLOCKWORK ORANGE",
    year: "1971",
    tag: "classic"
  },
  {
    id: "f_34",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/A%20Clockwork%20Orange%20%281971%29%20-%20Frame%2007.webp",
    answer: "A CLOCKWORK ORANGE",
    year: "1971",
    tag: "classic"
  },
  {
    id: "f_35",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/A%20Clockwork%20Orange%20%281971%29%20-%20Frame%2008.webp",
    answer: "A CLOCKWORK ORANGE",
    year: "1971",
    tag: "classic"
  },
  {
    id: "f_36",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/A%20Clockwork%20Orange%20%281971%29%20-%20Frame%2011.webp",
    answer: "A CLOCKWORK ORANGE",
    year: "1971",
    tag: "classic"
  },
  {
    id: "f_37",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/A%20Nightmare%20on%20Elm%20Street%20%281984%29%20-%20Frame%2011.webp",
    answer: "A NIGHTMARE ON ELM STREET",
    year: "1984",
    tag: "classic"
  },
  {
    id: "f_38",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/ANiMAL%20%282023%29%20-%20Frame%2001.webp",
    answer: "ANIMAL",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_39",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/ANiMAL%20%282023%29%20-%20Frame%2002.webp",
    answer: "ANIMAL",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_40",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/ANiMAL%20%282023%29%20-%20Frame%2003.webp",
    answer: "ANIMAL",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_41",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Aadujeevitham%20-%20The%20Goat%20Life%20%282024%29%20-%20Frame%2001.webp",
    answer: "AADUJEEVITHAM - THE GOAT LIFE",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_42",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Aadujeevitham%20-%20The%20Goat%20Life%20%282024%29%20-%20Frame%2002.webp",
    answer: "AADUJEEVITHAM - THE GOAT LIFE",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_43",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Aadujeevitham%20-%20The%20Goat%20Life%20%282024%29%20-%20Frame%2003.webp",
    answer: "AADUJEEVITHAM - THE GOAT LIFE",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_44",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Aakhri%20Sawal%20%282026%29%20-%20Frame%2001.webp",
    answer: "AAKHRI SAWAL",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_45",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Aakhri%20Sawal%20%282026%29%20-%20Frame%2002.webp",
    answer: "AAKHRI SAWAL",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_46",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Aakhri%20Sawal%20%282026%29%20-%20Frame%2003.webp",
    answer: "AAKHRI SAWAL",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_47",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Aasha%20%282026%29%20-%20Frame%2001.webp",
    answer: "AASHA",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_48",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Aasha%20%282026%29%20-%20Frame%2002.webp",
    answer: "AASHA",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_49",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Aasha%20%282026%29%20-%20Frame%2003.webp",
    answer: "AASHA",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_50",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Aashiqui%202%20%282013%29%20-%20Frame%2001.webp",
    answer: "AASHIQUI 2",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_51",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Aashiqui%202%20%282013%29%20-%20Frame%2002.webp",
    answer: "AASHIQUI 2",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_52",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Aashiqui%202%20%282013%29%20-%20Frame%2003.webp",
    answer: "AASHIQUI 2",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_53",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Aavesham%20%282024%29%20-%20Frame%2001.webp",
    answer: "AAVESHAM",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_54",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Aavesham%20%282024%29%20-%20Frame%2002.webp",
    answer: "AAVESHAM",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_55",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Aavesham%20%282024%29%20-%20Frame%2003.webp",
    answer: "AAVESHAM",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_56",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Abraham%20Ozler%20%282024%29%20-%20Frame%2001.webp",
    answer: "ABRAHAM OZLER",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_57",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Abraham%20Ozler%20%282024%29%20-%20Frame%2002.webp",
    answer: "ABRAHAM OZLER",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_58",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Abraham%20Ozler%20%282024%29%20-%20Frame%2003.webp",
    answer: "ABRAHAM OZLER",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_59",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Adbhut%20%282024%29%20-%20Frame%2001.webp",
    answer: "ADBHUT",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_60",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Adbhut%20%282024%29%20-%20Frame%2002.webp",
    answer: "ADBHUT",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_61",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Adbhut%20%282024%29%20-%20Frame%2003.webp",
    answer: "ADBHUT",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_62",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Alien%20%281979%29%20-%20Frame%2004.webp",
    answer: "ALIEN",
    year: "1979",
    tag: "classic"
  },
  {
    id: "f_63",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Alien%20%281979%29%20-%20Frame%2005.webp",
    answer: "ALIEN",
    year: "1979",
    tag: "classic"
  },
  {
    id: "f_64",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Alien%20%281979%29%20-%20Frame%2007.webp",
    answer: "ALIEN",
    year: "1979",
    tag: "classic"
  },
  {
    id: "f_65",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Alien%20%281979%29%20-%20Frame%2008.webp",
    answer: "ALIEN",
    year: "1979",
    tag: "classic"
  },
  {
    id: "f_66",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Aliens%20%281986%29%20-%20Frame%2001.webp",
    answer: "ALIENS",
    year: "1986",
    tag: "classic"
  },
  {
    id: "f_67",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Aliens%20%281986%29%20-%20Frame%2002.webp",
    answer: "ALIENS",
    year: "1986",
    tag: "classic"
  },
  {
    id: "f_68",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Aliens%20%281986%29%20-%20Frame%2003.webp",
    answer: "ALIENS",
    year: "1986",
    tag: "classic"
  },
  {
    id: "f_69",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Alpha%20%282026%29%20-%20Frame%2001.webp",
    answer: "ALPHA",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_70",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Alpha%20%282026%29%20-%20Frame%2002.webp",
    answer: "ALPHA",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_71",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Alpha%20%282026%29%20-%20Frame%2003.webp",
    answer: "ALPHA",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_72",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/American%20History%20X%20%281998%29%20-%20Frame%2011.webp",
    answer: "AMERICAN HISTORY X",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_73",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Am%C3%A9lie%20%282001%29%20-%20Frame%2002.webp",
    answer: "AMÉLIE",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_74",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Am%C3%A9lie%20%282001%29%20-%20Frame%2003.webp",
    answer: "AMÉLIE",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_75",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Am%C3%A9lie%20%282001%29%20-%20Frame%2004.webp",
    answer: "AMÉLIE",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_76",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Am%C3%A9lie%20%282001%29%20-%20Frame%2005.webp",
    answer: "AMÉLIE",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_77",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Am%C3%A9lie%20%282001%29%20-%20Frame%2006.webp",
    answer: "AMÉLIE",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_78",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Am%C3%A9lie%20%282001%29%20-%20Frame%2008.webp",
    answer: "AMÉLIE",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_79",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Am%C3%A9lie%20%282001%29%20-%20Frame%2009.webp",
    answer: "AMÉLIE",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_80",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Am%C3%A9lie%20%282001%29%20-%20Frame%2010.webp",
    answer: "AMÉLIE",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_81",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Am%C3%A9lie%20%282001%29%20-%20Frame%2011.webp",
    answer: "AMÉLIE",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_82",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Angrezi%20Medium%20%282020%29%20-%20Frame%2001.webp",
    answer: "ANGREZI MEDIUM",
    year: "2020",
    tag: "modern"
  },
  {
    id: "f_83",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Angrezi%20Medium%20%282020%29%20-%20Frame%2002.webp",
    answer: "ANGREZI MEDIUM",
    year: "2020",
    tag: "modern"
  },
  {
    id: "f_84",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Angrezi%20Medium%20%282020%29%20-%20Frame%2003.webp",
    answer: "ANGREZI MEDIUM",
    year: "2020",
    tag: "modern"
  },
  {
    id: "f_85",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ant-Man%20%282015%29%20-%20Frame%2003.webp",
    answer: "ANT-MAN",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_86",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ant-Man%20%282015%29%20-%20Frame%2004.webp",
    answer: "ANT-MAN",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_87",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ant-Man%20%282015%29%20-%20Frame%2010.webp",
    answer: "ANT-MAN",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_88",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ant-Man%20%282015%29%20-%20Frame%2011.webp",
    answer: "ANT-MAN",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_89",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ant-Man%20and%20the%20Wasp%20%282018%29%20-%20Frame%2001.webp",
    answer: "ANT-MAN AND THE WASP",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_90",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ant-Man%20and%20the%20Wasp%20%282018%29%20-%20Frame%2010.webp",
    answer: "ANT-MAN AND THE WASP",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_91",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ant-Man%20and%20the%20Wasp%20-%20Quantumania%20%282023%29%20-%20Frame%2005.webp",
    answer: "ANT-MAN AND THE WASP - QUANTUMANIA",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_92",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ant-Man%20and%20the%20Wasp%20-%20Quantumania%20%282023%29%20-%20Frame%2006.webp",
    answer: "ANT-MAN AND THE WASP - QUANTUMANIA",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_93",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ant-Man%20and%20the%20Wasp%20-%20Quantumania%20%282023%29%20-%20Frame%2007.webp",
    answer: "ANT-MAN AND THE WASP - QUANTUMANIA",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_94",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Apocalypse%20Now%20%281979%29%20-%20Frame%2001.webp",
    answer: "APOCALYPSE NOW",
    year: "1979",
    tag: "classic"
  },
  {
    id: "f_95",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Apocalypse%20Now%20%281979%29%20-%20Frame%2005.webp",
    answer: "APOCALYPSE NOW",
    year: "1979",
    tag: "classic"
  },
  {
    id: "f_96",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Apocalypse%20Now%20%281979%29%20-%20Frame%2007.webp",
    answer: "APOCALYPSE NOW",
    year: "1979",
    tag: "classic"
  },
  {
    id: "f_97",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Apocalypse%20Now%20%281979%29%20-%20Frame%2008.webp",
    answer: "APOCALYPSE NOW",
    year: "1979",
    tag: "classic"
  },
  {
    id: "f_98",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Apocalypse%20Now%20%281979%29%20-%20Frame%2009.webp",
    answer: "APOCALYPSE NOW",
    year: "1979",
    tag: "classic"
  },
  {
    id: "f_99",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Apocalypse%20Now%20%281979%29%20-%20Frame%2011.webp",
    answer: "APOCALYPSE NOW",
    year: "1979",
    tag: "classic"
  },
  {
    id: "f_100",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Arjun%20SO%20Vyjayanthi%20%282025%29%20-%20Frame%2001.webp",
    answer: "ARJUN SO VYJAYANTHI",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_101",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Arjun%20SO%20Vyjayanthi%20%282025%29%20-%20Frame%2002.webp",
    answer: "ARJUN SO VYJAYANTHI",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_102",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Arjun%20SO%20Vyjayanthi%20%282025%29%20-%20Frame%2003.webp",
    answer: "ARJUN SO VYJAYANTHI",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_103",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Aryabhatt%20Ka%20Zero%20%282026%29%20-%20Frame%2001.webp",
    answer: "ARYABHATT KA ZERO",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_104",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Aryabhatt%20Ka%20Zero%20%282026%29%20-%20Frame%2002.webp",
    answer: "ARYABHATT KA ZERO",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_105",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Aryabhatt%20Ka%20Zero%20%282026%29%20-%20Frame%2003.webp",
    answer: "ARYABHATT KA ZERO",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_106",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Athiradi%20%282026%29%20-%20Frame%2001.webp",
    answer: "ATHIRADI",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_107",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Athiradi%20%282026%29%20-%20Frame%2002.webp",
    answer: "ATHIRADI",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_108",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Athiradi%20%282026%29%20-%20Frame%2003.webp",
    answer: "ATHIRADI",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_109",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Autonagar%20Surya%20%282014%29%20-%20Frame%2001.webp",
    answer: "AUTONAGAR SURYA",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_110",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Autonagar%20Surya%20%282014%29%20-%20Frame%2002.webp",
    answer: "AUTONAGAR SURYA",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_111",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Autonagar%20Surya%20%282014%29%20-%20Frame%2003.webp",
    answer: "AUTONAGAR SURYA",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_112",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Avatar%20%282009%29%20-%20Frame%2001.webp",
    answer: "AVATAR",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_113",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Avatar%20%282009%29%20-%20Frame%2002.webp",
    answer: "AVATAR",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_114",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Avatar%20%282009%29%20-%20Frame%2003.webp",
    answer: "AVATAR",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_115",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Avatar%20%282009%29%20-%20Frame%2004.webp",
    answer: "AVATAR",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_116",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Avatar%20%282009%29%20-%20Frame%2005.webp",
    answer: "AVATAR",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_117",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Avatar%20%282009%29%20-%20Frame%2006.webp",
    answer: "AVATAR",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_118",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Avatar%20%282009%29%20-%20Frame%2007.webp",
    answer: "AVATAR",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_119",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Avatar%20%282009%29%20-%20Frame%2008.webp",
    answer: "AVATAR",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_120",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Avatar%20%282009%29%20-%20Frame%2009.webp",
    answer: "AVATAR",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_121",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Avatar%20%282009%29%20-%20Frame%2010.webp",
    answer: "AVATAR",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_122",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Avatar%20%282009%29%20-%20Frame%2011.webp",
    answer: "AVATAR",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_123",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Avengers%20-%20Age%20of%20Ultron%20%282015%29%20-%20Frame%2009.webp",
    answer: "AVENGERS - AGE OF ULTRON",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_124",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Avengers%20-%20Age%20of%20Ultron%20%282015%29%20-%20Frame%2011.webp",
    answer: "AVENGERS - AGE OF ULTRON",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_125",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Avengers%20-%20Endgame%20%282019%29%20-%20Frame%2004.webp",
    answer: "AVENGERS - ENDGAME",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_126",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Avengers%20-%20Endgame%20%282019%29%20-%20Frame%2005.webp",
    answer: "AVENGERS - ENDGAME",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_127",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Avengers%20-%20Endgame%20%282019%29%20-%20Frame%2008.webp",
    answer: "AVENGERS - ENDGAME",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_128",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Avengers%20-%20Infinity%20War%20%282018%29%20-%20Frame%2002.webp",
    answer: "AVENGERS - INFINITY WAR",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_129",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Avengers%20-%20Infinity%20War%20%282018%29%20-%20Frame%2007.webp",
    answer: "AVENGERS - INFINITY WAR",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_130",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Avengers%20-%20Infinity%20War%20%282018%29%20-%20Frame%2008.webp",
    answer: "AVENGERS - INFINITY WAR",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_131",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Awarapan%20%282007%29%20-%20Frame%2001.webp",
    answer: "AWARAPAN",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_132",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Awarapan%20%282007%29%20-%20Frame%2002.webp",
    answer: "AWARAPAN",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_133",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Awarapan%20%282007%29%20-%20Frame%2003.webp",
    answer: "AWARAPAN",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_134",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Awarapan%202%20%282026%29%20-%20Frame%2001.webp",
    answer: "AWARAPAN 2",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_135",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Awarapan%202%20%282026%29%20-%20Frame%2002.webp",
    answer: "AWARAPAN 2",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_136",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Awarapan%202%20%282026%29%20-%20Frame%2003.webp",
    answer: "AWARAPAN 2",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_137",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/BOMBAY%20STORIES%20%282026%29%20-%20Frame%2001.webp",
    answer: "BOMBAY STORIES",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_138",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/BOMBAY%20STORIES%20%282026%29%20-%20Frame%2002.webp",
    answer: "BOMBAY STORIES",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_139",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/BOMBAY%20STORIES%20%282026%29%20-%20Frame%2003.webp",
    answer: "BOMBAY STORIES",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_140",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/BRO%20%282023%29%20-%20Frame%2001.webp",
    answer: "BRO",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_141",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/BRO%20%282023%29%20-%20Frame%2002.webp",
    answer: "BRO",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_142",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/BRO%20%282023%29%20-%20Frame%2003.webp",
    answer: "BRO",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_143",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Babita%20Singh%20Reporting%20%282026%29%20-%20Frame%2001.webp",
    answer: "BABITA SINGH REPORTING",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_144",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Babita%20Singh%20Reporting%20%282026%29%20-%20Frame%2002.webp",
    answer: "BABITA SINGH REPORTING",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_145",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Babita%20Singh%20Reporting%20%282026%29%20-%20Frame%2003.webp",
    answer: "BABITA SINGH REPORTING",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_146",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Baby%20%282023%29%20-%20Frame%2001.webp",
    answer: "BABY",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_147",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Baby%20%282023%29%20-%20Frame%2002.webp",
    answer: "BABY",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_148",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Baby%20%282023%29%20-%20Frame%2003.webp",
    answer: "BABY",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_149",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Baby%20Do%20Die%20Do%20%282026%29%20-%20Frame%2001.webp",
    answer: "BABY DO DIE DO",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_150",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Baby%20Do%20Die%20Do%20%282026%29%20-%20Frame%2002.webp",
    answer: "BABY DO DIE DO",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_151",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Baby%20Do%20Die%20Do%20%282026%29%20-%20Frame%2003.webp",
    answer: "BABY DO DIE DO",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_152",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Back%20to%20the%20Future%20%281985%29%20-%20Frame%2001.webp",
    answer: "BACK TO THE FUTURE",
    year: "1985",
    tag: "classic"
  },
  {
    id: "f_153",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Back%20to%20the%20Future%20%281985%29%20-%20Frame%2005.webp",
    answer: "BACK TO THE FUTURE",
    year: "1985",
    tag: "classic"
  },
  {
    id: "f_154",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Back%20to%20the%20Future%20%281985%29%20-%20Frame%2006.webp",
    answer: "BACK TO THE FUTURE",
    year: "1985",
    tag: "classic"
  },
  {
    id: "f_155",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Back%20to%20the%20Future%20%281985%29%20-%20Frame%2008.webp",
    answer: "BACK TO THE FUTURE",
    year: "1985",
    tag: "classic"
  },
  {
    id: "f_156",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Back%20to%20the%20Future%20%281985%29%20-%20Frame%2009.webp",
    answer: "BACK TO THE FUTURE",
    year: "1985",
    tag: "classic"
  },
  {
    id: "f_157",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Back%20to%20the%20Future%20%281985%29%20-%20Frame%2010.webp",
    answer: "BACK TO THE FUTURE",
    year: "1985",
    tag: "classic"
  },
  {
    id: "f_158",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Back%20to%20the%20Future%20%281985%29%20-%20Frame%2012.webp",
    answer: "BACK TO THE FUTURE",
    year: "1985",
    tag: "classic"
  },
  {
    id: "f_159",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Back%20to%20the%20Future%20Part%20II%20%281989%29%20-%20Frame%2001.webp",
    answer: "BACK TO THE FUTURE PART II",
    year: "1989",
    tag: "classic"
  },
  {
    id: "f_160",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Back%20to%20the%20Future%20Part%20II%20%281989%29%20-%20Frame%2002.webp",
    answer: "BACK TO THE FUTURE PART II",
    year: "1989",
    tag: "classic"
  },
  {
    id: "f_161",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Back%20to%20the%20Future%20Part%20II%20%281989%29%20-%20Frame%2010.webp",
    answer: "BACK TO THE FUTURE PART II",
    year: "1989",
    tag: "classic"
  },
  {
    id: "f_162",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Back%20to%20the%20Future%20Part%20II%20%281989%29%20-%20Frame%2011.webp",
    answer: "BACK TO THE FUTURE PART II",
    year: "1989",
    tag: "classic"
  },
  {
    id: "f_163",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Back%20to%20the%20Future%20Part%20III%20%281990%29%20-%20Frame%2002.webp",
    answer: "BACK TO THE FUTURE PART III",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_164",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Back%20to%20the%20Future%20Part%20III%20%281990%29%20-%20Frame%2003.webp",
    answer: "BACK TO THE FUTURE PART III",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_165",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Back%20to%20the%20Future%20Part%20III%20%281990%29%20-%20Frame%2004.webp",
    answer: "BACK TO THE FUTURE PART III",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_166",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Back%20to%20the%20Future%20Part%20III%20%281990%29%20-%20Frame%2005.webp",
    answer: "BACK TO THE FUTURE PART III",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_167",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Back%20to%20the%20Future%20Part%20III%20%281990%29%20-%20Frame%2006.webp",
    answer: "BACK TO THE FUTURE PART III",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_168",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Back%20to%20the%20Future%20Part%20III%20%281990%29%20-%20Frame%2009.webp",
    answer: "BACK TO THE FUTURE PART III",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_169",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Back%20to%20the%20Future%20Part%20III%20%281990%29%20-%20Frame%2011.webp",
    answer: "BACK TO THE FUTURE PART III",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_170",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bagheera%20%282024%29%20-%20Frame%2001.webp",
    answer: "BAGHEERA",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_171",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bagheera%20%282024%29%20-%20Frame%2002.webp",
    answer: "BAGHEERA",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_172",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bagheera%20%282024%29%20-%20Frame%2003.webp",
    answer: "BAGHEERA",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_173",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bahubali%20-%20The%20Beginning%20%282015%29%20-%20Frame%2001.webp",
    answer: "BAHUBALI - THE BEGINNING",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_174",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bahubali%20-%20The%20Beginning%20%282015%29%20-%20Frame%2002.webp",
    answer: "BAHUBALI - THE BEGINNING",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_175",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bahubali%20-%20The%20Beginning%20%282015%29%20-%20Frame%2003.webp",
    answer: "BAHUBALI - THE BEGINNING",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_176",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bahubali%202%20-%20The%20Conclusion%20%282017%29%20-%20Frame%2001.webp",
    answer: "BAHUBALI 2 - THE CONCLUSION",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_177",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bahubali%202%20-%20The%20Conclusion%20%282017%29%20-%20Frame%2002.webp",
    answer: "BAHUBALI 2 - THE CONCLUSION",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_178",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bahubali%202%20-%20The%20Conclusion%20%282017%29%20-%20Frame%2003.webp",
    answer: "BAHUBALI 2 - THE CONCLUSION",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_179",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Balan%20-%20The%20Boy%20%282026%29%20-%20Frame%2001.webp",
    answer: "BALAN - THE BOY",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_180",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Balan%20-%20The%20Boy%20%282026%29%20-%20Frame%2002.webp",
    answer: "BALAN - THE BOY",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_181",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Balan%20-%20The%20Boy%20%282026%29%20-%20Frame%2003.webp",
    answer: "BALAN - THE BOY",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_182",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bandar%20%282026%29%20-%20Frame%2001.webp",
    answer: "BANDAR",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_183",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bandar%20%282026%29%20-%20Frame%2002.webp",
    answer: "BANDAR",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_184",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bandar%20%282026%29%20-%20Frame%2003.webp",
    answer: "BANDAR",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_185",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Batman%20Begins%20%282005%29%20-%20Frame%2002.webp",
    answer: "BATMAN BEGINS",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_186",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bethlehem%20Kudumba%20Unit%20%282026%29%20-%20Frame%2001.webp",
    answer: "BETHLEHEM KUDUMBA UNIT",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_187",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bethlehem%20Kudumba%20Unit%20%282026%29%20-%20Frame%2002.webp",
    answer: "BETHLEHEM KUDUMBA UNIT",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_188",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bethlehem%20Kudumba%20Unit%20%282026%29%20-%20Frame%2003.webp",
    answer: "BETHLEHEM KUDUMBA UNIT",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_189",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bharat%20Bhhagya%20Viddhaata%20%282026%29%20-%20Frame%2001.webp",
    answer: "BHARAT BHHAGYA VIDDHAATA",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_190",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bharat%20Bhhagya%20Viddhaata%20%282026%29%20-%20Frame%2002.webp",
    answer: "BHARAT BHHAGYA VIDDHAATA",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_191",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bharat%20Bhhagya%20Viddhaata%20%282026%29%20-%20Frame%2003.webp",
    answer: "BHARAT BHHAGYA VIDDHAATA",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_192",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bhavesh%20Joshi%20Superhero%20%282018%29%20-%20Frame%2001.webp",
    answer: "BHAVESH JOSHI SUPERHERO",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_193",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bhavesh%20Joshi%20Superhero%20%282018%29%20-%20Frame%2002.webp",
    answer: "BHAVESH JOSHI SUPERHERO",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_194",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bhavesh%20Joshi%20Superhero%20%282018%29%20-%20Frame%2003.webp",
    answer: "BHAVESH JOSHI SUPERHERO",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_195",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bheemla%20Nayak%20%282022%29%20-%20Frame%2001.webp",
    answer: "BHEEMLA NAYAK",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_196",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bheemla%20Nayak%20%282022%29%20-%20Frame%2002.webp",
    answer: "BHEEMLA NAYAK",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_197",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bheemla%20Nayak%20%282022%29%20-%20Frame%2003.webp",
    answer: "BHEEMLA NAYAK",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_198",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bheeshma%20Parvam%20%282022%29%20-%20Frame%2001.webp",
    answer: "BHEESHMA PARVAM",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_199",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bheeshma%20Parvam%20%282022%29%20-%20Frame%2002.webp",
    answer: "BHEESHMA PARVAM",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_200",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bheeshma%20Parvam%20%282022%29%20-%20Frame%2003.webp",
    answer: "BHEESHMA PARVAM",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_201",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bhool%20Bhulaiyaa%202%20%282022%29%20-%20Frame%2001.webp",
    answer: "BHOOL BHULAIYAA 2",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_202",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bhool%20Bhulaiyaa%202%20%282022%29%20-%20Frame%2002.webp",
    answer: "BHOOL BHULAIYAA 2",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_203",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bhool%20Bhulaiyaa%202%20%282022%29%20-%20Frame%2003.webp",
    answer: "BHOOL BHULAIYAA 2",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_204",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Black%20Panther%20%282018%29%20-%20Frame%2001.webp",
    answer: "BLACK PANTHER",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_205",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Black%20Panther%20%282018%29%20-%20Frame%2002.webp",
    answer: "BLACK PANTHER",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_206",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Black%20Panther%20%282018%29%20-%20Frame%2003.webp",
    answer: "BLACK PANTHER",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_207",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Black%20Panther%20%282018%29%20-%20Frame%2009.webp",
    answer: "BLACK PANTHER",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_208",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Black%20Panther%20-%20Wakanda%20Forever%20%282022%29%20-%20Frame%2001.webp",
    answer: "BLACK PANTHER - WAKANDA FOREVER",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_209",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Black%20Panther%20-%20Wakanda%20Forever%20%282022%29%20-%20Frame%2003.webp",
    answer: "BLACK PANTHER - WAKANDA FOREVER",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_210",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Black%20Panther%20-%20Wakanda%20Forever%20%282022%29%20-%20Frame%2004.webp",
    answer: "BLACK PANTHER - WAKANDA FOREVER",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_211",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Black%20Panther%20-%20Wakanda%20Forever%20%282022%29%20-%20Frame%2005.webp",
    answer: "BLACK PANTHER - WAKANDA FOREVER",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_212",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Black%20Panther%20-%20Wakanda%20Forever%20%282022%29%20-%20Frame%2009.webp",
    answer: "BLACK PANTHER - WAKANDA FOREVER",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_213",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Black%20Panther%20-%20Wakanda%20Forever%20%282022%29%20-%20Frame%2010.webp",
    answer: "BLACK PANTHER - WAKANDA FOREVER",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_214",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Black%20Swan%20%282010%29%20-%20Frame%2001.webp",
    answer: "BLACK SWAN",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_215",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Black%20Swan%20%282010%29%20-%20Frame%2002.webp",
    answer: "BLACK SWAN",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_216",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Black%20Swan%20%282010%29%20-%20Frame%2006.webp",
    answer: "BLACK SWAN",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_217",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Black%20Swan%20%282010%29%20-%20Frame%2011.webp",
    answer: "BLACK SWAN",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_218",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Black%20Widow%20%282021%29%20-%20Frame%2001.webp",
    answer: "BLACK WIDOW",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_219",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Black%20Widow%20%282021%29%20-%20Frame%2004.webp",
    answer: "BLACK WIDOW",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_220",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Black%20Widow%20%282021%29%20-%20Frame%2005.webp",
    answer: "BLACK WIDOW",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_221",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Black%20Widow%20%282021%29%20-%20Frame%2006.webp",
    answer: "BLACK WIDOW",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_222",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Black%20Widow%20%282021%29%20-%20Frame%2007.webp",
    answer: "BLACK WIDOW",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_223",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Black%20Widow%20%282021%29%20-%20Frame%2008.webp",
    answer: "BLACK WIDOW",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_224",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Black%20Widow%20%282021%29%20-%20Frame%2011.webp",
    answer: "BLACK WIDOW",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_225",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Blade%20II%20%282002%29%20-%20Frame%2002.webp",
    answer: "BLADE II",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_226",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Blade%20II%20%282002%29%20-%20Frame%2006.webp",
    answer: "BLADE II",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_227",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Blade%20II%20%282002%29%20-%20Frame%2007.webp",
    answer: "BLADE II",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_228",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Blade%20II%20%282002%29%20-%20Frame%2010.webp",
    answer: "BLADE II",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_229",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Blade%20Runner%20%281982%29%20-%20Frame%2003.webp",
    answer: "BLADE RUNNER",
    year: "1982",
    tag: "classic"
  },
  {
    id: "f_230",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Blade%20Runner%20%281982%29%20-%20Frame%2005.webp",
    answer: "BLADE RUNNER",
    year: "1982",
    tag: "classic"
  },
  {
    id: "f_231",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Blade%20Runner%20%281982%29%20-%20Frame%2006.webp",
    answer: "BLADE RUNNER",
    year: "1982",
    tag: "classic"
  },
  {
    id: "f_232",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Blade%20Runner%20%281982%29%20-%20Frame%2007.webp",
    answer: "BLADE RUNNER",
    year: "1982",
    tag: "classic"
  },
  {
    id: "f_233",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Blade%20Runner%20%281982%29%20-%20Frame%2008.webp",
    answer: "BLADE RUNNER",
    year: "1982",
    tag: "classic"
  },
  {
    id: "f_234",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Blade%20Runner%20%281982%29%20-%20Frame%2009.webp",
    answer: "BLADE RUNNER",
    year: "1982",
    tag: "classic"
  },
  {
    id: "f_235",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Blade%20Runner%202049%20%282017%29%20-%20Frame%2001.webp",
    answer: "BLADE RUNNER 2049",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_236",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Blade%20Runner%202049%20%282017%29%20-%20Frame%2002.webp",
    answer: "BLADE RUNNER 2049",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_237",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Blade%20Runner%202049%20%282017%29%20-%20Frame%2004.webp",
    answer: "BLADE RUNNER 2049",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_238",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Blade%20Runner%202049%20%282017%29%20-%20Frame%2007.webp",
    answer: "BLADE RUNNER 2049",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_239",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Blade%20Runner%202049%20%282017%29%20-%20Frame%2011.webp",
    answer: "BLADE RUNNER 2049",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_240",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Blue%20Cave%20%282024%29%20-%20Frame%2001.webp",
    answer: "BLUE CAVE",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_241",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Blue%20Cave%20%282024%29%20-%20Frame%2002.webp",
    answer: "BLUE CAVE",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_242",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Blue%20Cave%20%282024%29%20-%20Frame%2003.webp",
    answer: "BLUE CAVE",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_243",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/BrahMastra%20Part%20One%20-%20Shiva%20%282022%29%20-%20Frame%2001.webp",
    answer: "BRAHMASTRA PART ONE - SHIVA",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_244",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bramayugam%20%282024%29%20-%20Frame%2001.webp",
    answer: "BRAMAYUGAM",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_245",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bramayugam%20%282024%29%20-%20Frame%2002.webp",
    answer: "BRAMAYUGAM",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_246",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bramayugam%20%282024%29%20-%20Frame%2003.webp",
    answer: "BRAMAYUGAM",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_247",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Braveheart%20%281995%29%20-%20Frame%2001.webp",
    answer: "BRAVEHEART",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_248",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Braveheart%20%281995%29%20-%20Frame%2002.webp",
    answer: "BRAVEHEART",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_249",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Braveheart%20%281995%29%20-%20Frame%2004.webp",
    answer: "BRAVEHEART",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_250",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Braveheart%20%281995%29%20-%20Frame%2005.webp",
    answer: "BRAVEHEART",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_251",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Braveheart%20%281995%29%20-%20Frame%2006.webp",
    answer: "BRAVEHEART",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_252",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Braveheart%20%281995%29%20-%20Frame%2007.webp",
    answer: "BRAVEHEART",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_253",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Braveheart%20%281995%29%20-%20Frame%2009.webp",
    answer: "BRAVEHEART",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_254",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Braveheart%20%281995%29%20-%20Frame%2010.webp",
    answer: "BRAVEHEART",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_255",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Braveheart%20%281995%29%20-%20Frame%2011.webp",
    answer: "BRAVEHEART",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_256",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/BrocheVareVarura%20%282019%29%20-%20Frame%2001.webp",
    answer: "BROCHEVAREVARURA",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_257",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/BrocheVareVarura%20%282019%29%20-%20Frame%2002.webp",
    answer: "BROCHEVAREVARURA",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_258",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/BrocheVareVarura%20%282019%29%20-%20Frame%2003.webp",
    answer: "BROCHEVAREVARURA",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_259",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bumblebee%20%282018%29%20-%20Frame%2003.webp",
    answer: "BUMBLEBEE",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_260",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bumblebee%20%282018%29%20-%20Frame%2004.webp",
    answer: "BUMBLEBEE",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_261",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bumblebee%20%282018%29%20-%20Frame%2010.webp",
    answer: "BUMBLEBEE",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_262",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Bumblebee%20%282018%29%20-%20Frame%2011.webp",
    answer: "BUMBLEBEE",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_263",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Captain%20America%20-%20Civil%20War%20%282016%29%20-%20Frame%2006.webp",
    answer: "CAPTAIN AMERICA - CIVIL WAR",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_264",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Captain%20America%20-%20Civil%20War%20%282016%29%20-%20Frame%2008.webp",
    answer: "CAPTAIN AMERICA - CIVIL WAR",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_265",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Captain%20America%20-%20Civil%20War%20%282016%29%20-%20Frame%2009.webp",
    answer: "CAPTAIN AMERICA - CIVIL WAR",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_266",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Captain%20America%20-%20Civil%20War%20%282016%29%20-%20Frame%2010.webp",
    answer: "CAPTAIN AMERICA - CIVIL WAR",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_267",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Captain%20America%20-%20The%20First%20Avenger%20%282011%29%20-%20Frame%2006.webp",
    answer: "CAPTAIN AMERICA - THE FIRST AVENGER",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_268",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Captain%20America%20-%20The%20First%20Avenger%20%282011%29%20-%20Frame%2009.webp",
    answer: "CAPTAIN AMERICA - THE FIRST AVENGER",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_269",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Captain%20America%20-%20The%20Winter%20Soldier%20%282014%29%20-%20Frame%2010.webp",
    answer: "CAPTAIN AMERICA - THE WINTER SOLDIER",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_270",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Captain%20Marvel%20%282019%29%20-%20Frame%2006.webp",
    answer: "CAPTAIN MARVEL",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_271",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Captain%20Marvel%20%282019%29%20-%20Frame%2007.webp",
    answer: "CAPTAIN MARVEL",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_272",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Captain%20Marvel%20%282019%29%20-%20Frame%2008.webp",
    answer: "CAPTAIN MARVEL",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_273",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Captain%20Miller%20%282024%29%20-%20Frame%2001.webp",
    answer: "CAPTAIN MILLER",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_274",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Captain%20Miller%20%282024%29%20-%20Frame%2002.webp",
    answer: "CAPTAIN MILLER",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_275",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Carry%20on%20Jatta%203%20%282023%29%20-%20Frame%2001.webp",
    answer: "CARRY ON JATTA 3",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_276",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Carry%20on%20Jatta%203%20%282023%29%20-%20Frame%2002.webp",
    answer: "CARRY ON JATTA 3",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_277",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Carry%20on%20Jatta%203%20%282023%29%20-%20Frame%2003.webp",
    answer: "CARRY ON JATTA 3",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_278",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Casablanca%20%281942%29%20-%20Frame%2002.webp",
    answer: "CASABLANCA",
    year: "1942",
    tag: "classic"
  },
  {
    id: "f_279",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Casablanca%20%281942%29%20-%20Frame%2006.webp",
    answer: "CASABLANCA",
    year: "1942",
    tag: "classic"
  },
  {
    id: "f_280",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Casablanca%20%281942%29%20-%20Frame%2011.webp",
    answer: "CASABLANCA",
    year: "1942",
    tag: "classic"
  },
  {
    id: "f_281",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Casino%20%281995%29%20-%20Frame%2002.webp",
    answer: "CASINO",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_282",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Casino%20%281995%29%20-%20Frame%2003.webp",
    answer: "CASINO",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_283",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Casino%20%281995%29%20-%20Frame%2004.webp",
    answer: "CASINO",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_284",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Casino%20%281995%29%20-%20Frame%2005.webp",
    answer: "CASINO",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_285",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Casino%20%281995%29%20-%20Frame%2006.webp",
    answer: "CASINO",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_286",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Casino%20%281995%29%20-%20Frame%2007.webp",
    answer: "CASINO",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_287",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Casino%20%281995%29%20-%20Frame%2009.webp",
    answer: "CASINO",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_288",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Casino%20%281995%29%20-%20Frame%2010.webp",
    answer: "CASINO",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_289",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Casino%20Royale%20%282006%29%20-%20Frame%2002.webp",
    answer: "CASINO ROYALE",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_290",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Casino%20Royale%20%282006%29%20-%20Frame%2003.webp",
    answer: "CASINO ROYALE",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_291",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Casino%20Royale%20%282006%29%20-%20Frame%2004.webp",
    answer: "CASINO ROYALE",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_292",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Casino%20Royale%20%282006%29%20-%20Frame%2005.webp",
    answer: "CASINO ROYALE",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_293",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Casino%20Royale%20%282006%29%20-%20Frame%2008.webp",
    answer: "CASINO ROYALE",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_294",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Casino%20Royale%20%282006%29%20-%20Frame%2011.webp",
    answer: "CASINO ROYALE",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_295",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Catch%20Me%20If%20You%20Can%20%282002%29%20-%20Frame%2003.webp",
    answer: "CATCH ME IF YOU CAN",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_296",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Catch%20Me%20If%20You%20Can%20%282002%29%20-%20Frame%2004.webp",
    answer: "CATCH ME IF YOU CAN",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_297",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Catch%20Me%20If%20You%20Can%20%282002%29%20-%20Frame%2005.webp",
    answer: "CATCH ME IF YOU CAN",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_298",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Catch%20Me%20If%20You%20Can%20%282002%29%20-%20Frame%2006.webp",
    answer: "CATCH ME IF YOU CAN",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_299",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Catch%20Me%20If%20You%20Can%20%282002%29%20-%20Frame%2007.webp",
    answer: "CATCH ME IF YOU CAN",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_300",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Catch%20Me%20If%20You%20Can%20%282002%29%20-%20Frame%2008.webp",
    answer: "CATCH ME IF YOU CAN",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_301",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Catch%20Me%20If%20You%20Can%20%282002%29%20-%20Frame%2009.webp",
    answer: "CATCH ME IF YOU CAN",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_302",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Catch%20Me%20If%20You%20Can%20%282002%29%20-%20Frame%2010.webp",
    answer: "CATCH ME IF YOU CAN",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_303",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Catch%20Me%20If%20You%20Can%20%282002%29%20-%20Frame%2011.webp",
    answer: "CATCH ME IF YOU CAN",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_304",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Chaal%20Jeevi%20Laiye%20%282019%29%20-%20Frame%2001.webp",
    answer: "CHAAL JEEVI LAIYE",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_305",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Chaal%20Jeevi%20Laiye%20%282019%29%20-%20Frame%2002.webp",
    answer: "CHAAL JEEVI LAIYE",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_306",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Chaal%20Jeevi%20Laiye%20%282019%29%20-%20Frame%2003.webp",
    answer: "CHAAL JEEVI LAIYE",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_307",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Chaaver%20%282023%29%20-%20Frame%2001.webp",
    answer: "CHAAVER",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_308",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Chaaver%20%282023%29%20-%20Frame%2002.webp",
    answer: "CHAAVER",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_309",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Chaaver%20%282023%29%20-%20Frame%2003.webp",
    answer: "CHAAVER",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_310",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Chal%20Mera%20Putt%20%282019%29%20-%20Frame%2001.webp",
    answer: "CHAL MERA PUTT",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_311",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Chal%20Mera%20Putt%20%282019%29%20-%20Frame%2002.webp",
    answer: "CHAL MERA PUTT",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_312",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Chal%20Mera%20Putt%20%282019%29%20-%20Frame%2003.webp",
    answer: "CHAL MERA PUTT",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_313",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Chal%20Mera%20Putt%202%20%282020%29%20-%20Frame%2001.webp",
    answer: "CHAL MERA PUTT 2",
    year: "2020",
    tag: "modern"
  },
  {
    id: "f_314",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Chal%20Mera%20Putt%202%20%282020%29%20-%20Frame%2002.webp",
    answer: "CHAL MERA PUTT 2",
    year: "2020",
    tag: "modern"
  },
  {
    id: "f_315",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Chal%20Mera%20Putt%202%20%282020%29%20-%20Frame%2003.webp",
    answer: "CHAL MERA PUTT 2",
    year: "2020",
    tag: "modern"
  },
  {
    id: "f_316",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Chal%20Mera%20Putt%203%20%282021%29%20-%20Frame%2001.webp",
    answer: "CHAL MERA PUTT 3",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_317",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Chal%20Mera%20Putt%203%20%282021%29%20-%20Frame%2002.webp",
    answer: "CHAL MERA PUTT 3",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_318",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Chal%20Mera%20Putt%203%20%282021%29%20-%20Frame%2003.webp",
    answer: "CHAL MERA PUTT 3",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_319",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Chal%20Mera%20Putt%204%20%282025%29%20-%20Frame%2001.webp",
    answer: "CHAL MERA PUTT 4",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_320",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Chal%20Mera%20Putt%204%20%282025%29%20-%20Frame%2002.webp",
    answer: "CHAL MERA PUTT 4",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_321",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Chal%20Mera%20Putt%204%20%282025%29%20-%20Frame%2003.webp",
    answer: "CHAL MERA PUTT 4",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_322",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Chinatown%20%281974%29%20-%20Frame%2003.webp",
    answer: "CHINATOWN",
    year: "1974",
    tag: "classic"
  },
  {
    id: "f_323",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Chinatown%20%281974%29%20-%20Frame%2004.webp",
    answer: "CHINATOWN",
    year: "1974",
    tag: "classic"
  },
  {
    id: "f_324",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Chinatown%20%281974%29%20-%20Frame%2005.webp",
    answer: "CHINATOWN",
    year: "1974",
    tag: "classic"
  },
  {
    id: "f_325",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Chithha%20%282023%29%20-%20Frame%2001.webp",
    answer: "CHITHHA",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_326",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Chithha%20%282023%29%20-%20Frame%2002.webp",
    answer: "CHITHHA",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_327",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Chithha%20%282023%29%20-%20Frame%2003.webp",
    answer: "CHITHHA",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_328",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Cinema%20Paradiso%20%281988%29%20-%20Frame%2002.webp",
    answer: "CINEMA PARADISO",
    year: "1988",
    tag: "classic"
  },
  {
    id: "f_329",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Cinema%20Paradiso%20%281988%29%20-%20Frame%2005.webp",
    answer: "CINEMA PARADISO",
    year: "1988",
    tag: "classic"
  },
  {
    id: "f_330",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Cinema%20Paradiso%20%281988%29%20-%20Frame%2007.webp",
    answer: "CINEMA PARADISO",
    year: "1988",
    tag: "classic"
  },
  {
    id: "f_331",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Cinema%20Paradiso%20%281988%29%20-%20Frame%2010.webp",
    answer: "CINEMA PARADISO",
    year: "1988",
    tag: "classic"
  },
  {
    id: "f_332",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Citizen%20Kane%20%281941%29%20-%20Frame%2001.webp",
    answer: "CITIZEN KANE",
    year: "1941",
    tag: "classic"
  },
  {
    id: "f_333",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Citizen%20Kane%20%281941%29%20-%20Frame%2003.webp",
    answer: "CITIZEN KANE",
    year: "1941",
    tag: "classic"
  },
  {
    id: "f_334",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Citizen%20Kane%20%281941%29%20-%20Frame%2004.webp",
    answer: "CITIZEN KANE",
    year: "1941",
    tag: "classic"
  },
  {
    id: "f_335",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Citizen%20Kane%20%281941%29%20-%20Frame%2005.webp",
    answer: "CITIZEN KANE",
    year: "1941",
    tag: "classic"
  },
  {
    id: "f_336",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Citizen%20Kane%20%281941%29%20-%20Frame%2006.webp",
    answer: "CITIZEN KANE",
    year: "1941",
    tag: "classic"
  },
  {
    id: "f_337",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Citizen%20Kane%20%281941%29%20-%20Frame%2007.webp",
    answer: "CITIZEN KANE",
    year: "1941",
    tag: "classic"
  },
  {
    id: "f_338",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Citizen%20Kane%20%281941%29%20-%20Frame%2008.webp",
    answer: "CITIZEN KANE",
    year: "1941",
    tag: "classic"
  },
  {
    id: "f_339",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Citizen%20Kane%20%281941%29%20-%20Frame%2009.webp",
    answer: "CITIZEN KANE",
    year: "1941",
    tag: "classic"
  },
  {
    id: "f_340",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Citizen%20Kane%20%281941%29%20-%20Frame%2010.webp",
    answer: "CITIZEN KANE",
    year: "1941",
    tag: "classic"
  },
  {
    id: "f_341",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Citizen%20Kane%20%281941%29%20-%20Frame%2011.webp",
    answer: "CITIZEN KANE",
    year: "1941",
    tag: "classic"
  },
  {
    id: "f_342",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/City%20of%20God%20%282002%29%20-%20Frame%2001.webp",
    answer: "CITY OF GOD",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_343",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/City%20of%20God%20%282002%29%20-%20Frame%2011.webp",
    answer: "CITY OF GOD",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_344",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Cobra%20%282022%29%20-%20Frame%2001.webp",
    answer: "COBRA",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_345",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Cobra%20%282022%29%20-%20Frame%2002.webp",
    answer: "COBRA",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_346",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Cobra%20%282022%29%20-%20Frame%2003.webp",
    answer: "COBRA",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_347",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Cocaine%20%282026%29%20-%20Frame%2001.webp",
    answer: "COCAINE",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_348",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Cocaine%20%282026%29%20-%20Frame%2002.webp",
    answer: "COCAINE",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_349",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Cocaine%20%282026%29%20-%20Frame%2003.webp",
    answer: "COCAINE",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_350",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Cocktail%202%20%282026%29%20-%20Frame%2001.webp",
    answer: "COCKTAIL 2",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_351",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Cocktail%202%20%282026%29%20-%20Frame%2002.webp",
    answer: "COCKTAIL 2",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_352",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Cocktail%202%20%282026%29%20-%20Frame%2003.webp",
    answer: "COCKTAIL 2",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_353",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Creed%20%282015%29%20-%20Frame%2011.webp",
    answer: "CREED",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_354",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Daredevil%20%282003%29%20-%20Frame%2003.webp",
    answer: "DAREDEVIL",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_355",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Daredevil%20%282003%29%20-%20Frame%2004.webp",
    answer: "DAREDEVIL",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_356",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Daredevil%20%282003%29%20-%20Frame%2006.webp",
    answer: "DAREDEVIL",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_357",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Daredevil%20%282003%29%20-%20Frame%2008.webp",
    answer: "DAREDEVIL",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_358",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Daredevil%20%282003%29%20-%20Frame%2009.webp",
    answer: "DAREDEVIL",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_359",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dark%20%282026%29%20-%20Frame%2001.webp",
    answer: "DARK",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_360",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dark%20%282026%29%20-%20Frame%2002.webp",
    answer: "DARK",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_361",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dark%20%282026%29%20-%20Frame%2003.webp",
    answer: "DARK",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_362",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dawn%20of%20the%20Planet%20of%20the%20Apes%20%282014%29%20-%20Frame%2001.webp",
    answer: "DAWN OF THE PLANET OF THE APES",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_363",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dawn%20of%20the%20Planet%20of%20the%20Apes%20%282014%29%20-%20Frame%2002.webp",
    answer: "DAWN OF THE PLANET OF THE APES",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_364",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dawn%20of%20the%20Planet%20of%20the%20Apes%20%282014%29%20-%20Frame%2006.webp",
    answer: "DAWN OF THE PLANET OF THE APES",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_365",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dawn%20of%20the%20Planet%20of%20the%20Apes%20%282014%29%20-%20Frame%2007.webp",
    answer: "DAWN OF THE PLANET OF THE APES",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_366",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dawn%20of%20the%20Planet%20of%20the%20Apes%20%282014%29%20-%20Frame%2010.webp",
    answer: "DAWN OF THE PLANET OF THE APES",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_367",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dawn%20of%20the%20Planet%20of%20the%20Apes%20%282014%29%20-%20Frame%2011.webp",
    answer: "DAWN OF THE PLANET OF THE APES",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_368",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Deadpool%20%26%20Wolverine%20%282024%29%20-%20Frame%2001.webp",
    answer: "DEADPOOL & WOLVERINE",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_369",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Deadpool%20%26%20Wolverine%20%282024%29%20-%20Frame%2002.webp",
    answer: "DEADPOOL & WOLVERINE",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_370",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Deadpool%20%26%20Wolverine%20%282024%29%20-%20Frame%2007.webp",
    answer: "DEADPOOL & WOLVERINE",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_371",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Deadpool%20%26%20Wolverine%20%282024%29%20-%20Frame%2009.webp",
    answer: "DEADPOOL & WOLVERINE",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_372",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Deadpool%20%26%20Wolverine%20%282024%29%20-%20Frame%2010.webp",
    answer: "DEADPOOL & WOLVERINE",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_373",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Deadpool%20%282016%29%20-%20Frame%2001.webp",
    answer: "DEADPOOL",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_374",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Deadpool%20%282016%29%20-%20Frame%2002.webp",
    answer: "DEADPOOL",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_375",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Deadpool%20%282016%29%20-%20Frame%2005.webp",
    answer: "DEADPOOL",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_376",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Deadpool%20%282016%29%20-%20Frame%2007.webp",
    answer: "DEADPOOL",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_377",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Deadpool%20%282016%29%20-%20Frame%2010.webp",
    answer: "DEADPOOL",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_378",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Devara%20-%20Part%201%20%282024%29%20-%20Frame%2001.webp",
    answer: "DEVARA - PART 1",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_379",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Devara%20-%20Part%201%20%282024%29%20-%20Frame%2002.webp",
    answer: "DEVARA - PART 1",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_380",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Devara%20-%20Part%201%20%282024%29%20-%20Frame%2003.webp",
    answer: "DEVARA - PART 1",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_381",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dhamaal%204%20%282026%29%20-%20Frame%2001.webp",
    answer: "DHAMAAL 4",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_382",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dhamaal%204%20%282026%29%20-%20Frame%2002.webp",
    answer: "DHAMAAL 4",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_383",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dhamaal%204%20%282026%29%20-%20Frame%2003.webp",
    answer: "DHAMAAL 4",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_384",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dheeram%20%282025%29%20-%20Frame%2001.webp",
    answer: "DHEERAM",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_385",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dheeram%20%282025%29%20-%20Frame%2002.webp",
    answer: "DHEERAM",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_386",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dheeram%20%282025%29%20-%20Frame%2003.webp",
    answer: "DHEERAM",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_387",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dial%201975%20%282026%29%20-%20Frame%2001.webp",
    answer: "DIAL 1975",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_388",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dial%201975%20%282026%29%20-%20Frame%2002.webp",
    answer: "DIAL 1975",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_389",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dial%201975%20%282026%29%20-%20Frame%2003.webp",
    answer: "DIAL 1975",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_390",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dilwale%20Dulhania%20Le%20Jayenge%20%281995%29%20-%20Frame%2001.webp",
    answer: "DILWALE DULHANIA LE JAYENGE",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_391",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dilwale%20Dulhania%20Le%20Jayenge%20%281995%29%20-%20Frame%2002.webp",
    answer: "DILWALE DULHANIA LE JAYENGE",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_392",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dilwale%20Dulhania%20Le%20Jayenge%20%281995%29%20-%20Frame%2003.webp",
    answer: "DILWALE DULHANIA LE JAYENGE",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_393",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Doctor%20%282021%29%20-%20Frame%2001.webp",
    answer: "DOCTOR",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_394",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Doctor%20%282021%29%20-%20Frame%2002.webp",
    answer: "DOCTOR",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_395",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Doctor%20%282021%29%20-%20Frame%2003.webp",
    answer: "DOCTOR",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_396",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Doctor%20Strange%20%282016%29%20-%20Frame%2002.webp",
    answer: "DOCTOR STRANGE",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_397",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Doctor%20Strange%20%282016%29%20-%20Frame%2003.webp",
    answer: "DOCTOR STRANGE",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_398",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Doctor%20Strange%20%282016%29%20-%20Frame%2004.webp",
    answer: "DOCTOR STRANGE",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_399",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Doctor%20Strange%20%282016%29%20-%20Frame%2007.webp",
    answer: "DOCTOR STRANGE",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_400",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Doctor%20Strange%20%282016%29%20-%20Frame%2008.webp",
    answer: "DOCTOR STRANGE",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_401",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Doctor%20Strange%20%282016%29%20-%20Frame%2011.webp",
    answer: "DOCTOR STRANGE",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_402",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Doctor%20Strange%20in%20the%20Multiverse%20of%20Madness%20%282022%29%20-%20Frame%2001.webp",
    answer: "DOCTOR STRANGE IN THE MULTIVERSE OF MADNESS",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_403",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Doctor%20Strange%20in%20the%20Multiverse%20of%20Madness%20%282022%29%20-%20Frame%2003.webp",
    answer: "DOCTOR STRANGE IN THE MULTIVERSE OF MADNESS",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_404",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Doctor%20Strange%20in%20the%20Multiverse%20of%20Madness%20%282022%29%20-%20Frame%2005.webp",
    answer: "DOCTOR STRANGE IN THE MULTIVERSE OF MADNESS",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_405",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Doctor%20Strange%20in%20the%20Multiverse%20of%20Madness%20%282022%29%20-%20Frame%2006.webp",
    answer: "DOCTOR STRANGE IN THE MULTIVERSE OF MADNESS",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_406",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Doctor%20Strange%20in%20the%20Multiverse%20of%20Madness%20%282022%29%20-%20Frame%2007.webp",
    answer: "DOCTOR STRANGE IN THE MULTIVERSE OF MADNESS",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_407",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Doctor%20Strange%20in%20the%20Multiverse%20of%20Madness%20%282022%29%20-%20Frame%2010.webp",
    answer: "DOCTOR STRANGE IN THE MULTIVERSE OF MADNESS",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_408",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dont%20Be%20Shy%20%282026%29%20-%20Frame%2001.webp",
    answer: "DONT BE SHY",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_409",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dont%20Be%20Shy%20%282026%29%20-%20Frame%2002.webp",
    answer: "DONT BE SHY",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_410",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dont%20Be%20Shy%20%282026%29%20-%20Frame%2003.webp",
    answer: "DONT BE SHY",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_411",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Double%20Occupancy%20%282026%29%20-%20Frame%2001.webp",
    answer: "DOUBLE OCCUPANCY",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_412",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Double%20Occupancy%20%282026%29%20-%20Frame%2002.webp",
    answer: "DOUBLE OCCUPANCY",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_413",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Double%20Occupancy%20%282026%29%20-%20Frame%2003.webp",
    answer: "DOUBLE OCCUPANCY",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_414",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Double%20iSmart%20%282024%29%20-%20Frame%2001.webp",
    answer: "DOUBLE ISMART",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_415",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Double%20iSmart%20%282024%29%20-%20Frame%2002.webp",
    answer: "DOUBLE ISMART",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_416",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Double%20iSmart%20%282024%29%20-%20Frame%2003.webp",
    answer: "DOUBLE ISMART",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_417",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Drishyam%20%282015%29%20-%20Frame%2001.webp",
    answer: "DRISHYAM",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_418",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Drishyam%20%282015%29%20-%20Frame%2002.webp",
    answer: "DRISHYAM",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_419",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Drishyam%20%282015%29%20-%20Frame%2003.webp",
    answer: "DRISHYAM",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_420",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Drishyam%203%20%282026%29%20-%20Frame%2001.webp",
    answer: "DRISHYAM 3",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_421",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Drishyam%203%20%282026%29%20-%20Frame%2002.webp",
    answer: "DRISHYAM 3",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_422",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Drishyam%203%20%282026%29%20-%20Frame%2003.webp",
    answer: "DRISHYAM 3",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_423",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dune%20%282021%29%20-%20Frame%2001.webp",
    answer: "DUNE",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_424",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dune%20%282021%29%20-%20Frame%2005.webp",
    answer: "DUNE",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_425",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dune%20%282021%29%20-%20Frame%2010.webp",
    answer: "DUNE",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_426",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dune%20-%20Part%20Two%20%282024%29%20-%20Frame%2011.webp",
    answer: "DUNE - PART TWO",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_427",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dunki%20%282023%29%20-%20Frame%2001.webp",
    answer: "DUNKI",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_428",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dunki%20%282023%29%20-%20Frame%2002.webp",
    answer: "DUNKI",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_429",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Dunki%20%282023%29%20-%20Frame%2003.webp",
    answer: "DUNKI",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_430",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ek%20Paheli%20Leela%20%282015%29%20-%20Frame%2001.webp",
    answer: "EK PAHELI LEELA",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_431",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ek%20Paheli%20Leela%20%282015%29%20-%20Frame%2002.webp",
    answer: "EK PAHELI LEELA",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_432",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ek%20Paheli%20Leela%20%282015%29%20-%20Frame%2003.webp",
    answer: "EK PAHELI LEELA",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_433",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ek%20Villain%20%282014%29%20-%20Frame%2001.webp",
    answer: "EK VILLAIN",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_434",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ek%20Villain%20%282014%29%20-%20Frame%2002.webp",
    answer: "EK VILLAIN",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_435",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ek%20Villain%20%282014%29%20-%20Frame%2003.webp",
    answer: "EK VILLAIN",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_436",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Eternal%20Sunshine%20of%20the%20Spotless%20Mind%20%282004%29%20-%20Frame%2003.webp",
    answer: "ETERNAL SUNSHINE OF THE SPOTLESS MIND",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_437",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Eternal%20Sunshine%20of%20the%20Spotless%20Mind%20%282004%29%20-%20Frame%2005.webp",
    answer: "ETERNAL SUNSHINE OF THE SPOTLESS MIND",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_438",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Eternal%20Sunshine%20of%20the%20Spotless%20Mind%20%282004%29%20-%20Frame%2006.webp",
    answer: "ETERNAL SUNSHINE OF THE SPOTLESS MIND",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_439",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Eternal%20Sunshine%20of%20the%20Spotless%20Mind%20%282004%29%20-%20Frame%2008.webp",
    answer: "ETERNAL SUNSHINE OF THE SPOTLESS MIND",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_440",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Eternal%20Sunshine%20of%20the%20Spotless%20Mind%20%282004%29%20-%20Frame%2010.webp",
    answer: "ETERNAL SUNSHINE OF THE SPOTLESS MIND",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_441",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Eternals%20%282021%29%20-%20Frame%2002.webp",
    answer: "ETERNALS",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_442",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Eternals%20%282021%29%20-%20Frame%2003.webp",
    answer: "ETERNALS",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_443",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Eternals%20%282021%29%20-%20Frame%2005.webp",
    answer: "ETERNALS",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_444",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/F9%20-%20The%20Fast%20Saga%20%282021%29%20-%20Frame%2003.webp",
    answer: "F9 - THE FAST SAGA",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_445",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/F9%20-%20The%20Fast%20Saga%20%282021%29%20-%20Frame%2004.webp",
    answer: "F9 - THE FAST SAGA",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_446",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/F9%20-%20The%20Fast%20Saga%20%282021%29%20-%20Frame%2005.webp",
    answer: "F9 - THE FAST SAGA",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_447",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/F9%20-%20The%20Fast%20Saga%20%282021%29%20-%20Frame%2011.webp",
    answer: "F9 - THE FAST SAGA",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_448",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Falimy%20%282023%29%20-%20Frame%2001.webp",
    answer: "FALIMY",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_449",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Falimy%20%282023%29%20-%20Frame%2002.webp",
    answer: "FALIMY",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_450",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Falimy%20%282023%29%20-%20Frame%2003.webp",
    answer: "FALIMY",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_451",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fantastic%20Beasts%20-%20The%20Crimes%20of%20Grindelwald%20%282018%29%20-%20Frame%2002.webp",
    answer: "FANTASTIC BEASTS - THE CRIMES OF GRINDELWALD",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_452",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fantastic%20Beasts%20-%20The%20Crimes%20of%20Grindelwald%20%282018%29%20-%20Frame%2005.webp",
    answer: "FANTASTIC BEASTS - THE CRIMES OF GRINDELWALD",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_453",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fantastic%20Beasts%20-%20The%20Crimes%20of%20Grindelwald%20%282018%29%20-%20Frame%2006.webp",
    answer: "FANTASTIC BEASTS - THE CRIMES OF GRINDELWALD",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_454",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fantastic%20Beasts%20-%20The%20Crimes%20of%20Grindelwald%20%282018%29%20-%20Frame%2008.webp",
    answer: "FANTASTIC BEASTS - THE CRIMES OF GRINDELWALD",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_455",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fantastic%20Beasts%20-%20The%20Crimes%20of%20Grindelwald%20%282018%29%20-%20Frame%2009.webp",
    answer: "FANTASTIC BEASTS - THE CRIMES OF GRINDELWALD",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_456",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fantastic%20Beasts%20-%20The%20Crimes%20of%20Grindelwald%20%282018%29%20-%20Frame%2010.webp",
    answer: "FANTASTIC BEASTS - THE CRIMES OF GRINDELWALD",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_457",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fantastic%20Beasts%20-%20The%20Crimes%20of%20Grindelwald%20%282018%29%20-%20Frame%2011.webp",
    answer: "FANTASTIC BEASTS - THE CRIMES OF GRINDELWALD",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_458",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fantastic%20Beasts%20and%20Where%20to%20Find%20Them%20%282016%29%20-%20Frame%2004.webp",
    answer: "FANTASTIC BEASTS AND WHERE TO FIND THEM",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_459",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fantastic%20Four%20%282005%29%20-%20Frame%2001.webp",
    answer: "FANTASTIC FOUR",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_460",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fantastic%20Four%20%282005%29%20-%20Frame%2004.webp",
    answer: "FANTASTIC FOUR",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_461",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fantastic%20Four%20%282005%29%20-%20Frame%2005.webp",
    answer: "FANTASTIC FOUR",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_462",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fantastic%20Four%20%282005%29%20-%20Frame%2006.webp",
    answer: "FANTASTIC FOUR",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_463",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fantastic%20Four%20%282005%29%20-%20Frame%2007.webp",
    answer: "FANTASTIC FOUR",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_464",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fantastic%20Four%20%282005%29%20-%20Frame%2010.webp",
    answer: "FANTASTIC FOUR",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_465",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fantastic%20Four%20%282005%29%20-%20Frame%2011.webp",
    answer: "FANTASTIC FOUR",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_466",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fargo%20%281996%29%20-%20Frame%2001.webp",
    answer: "FARGO",
    year: "1996",
    tag: "classic"
  },
  {
    id: "f_467",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fargo%20%281996%29%20-%20Frame%2003.webp",
    answer: "FARGO",
    year: "1996",
    tag: "classic"
  },
  {
    id: "f_468",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fargo%20%281996%29%20-%20Frame%2004.webp",
    answer: "FARGO",
    year: "1996",
    tag: "classic"
  },
  {
    id: "f_469",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fargo%20%281996%29%20-%20Frame%2005.webp",
    answer: "FARGO",
    year: "1996",
    tag: "classic"
  },
  {
    id: "f_470",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fargo%20%281996%29%20-%20Frame%2006.webp",
    answer: "FARGO",
    year: "1996",
    tag: "classic"
  },
  {
    id: "f_471",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fargo%20%281996%29%20-%20Frame%2010.webp",
    answer: "FARGO",
    year: "1996",
    tag: "classic"
  },
  {
    id: "f_472",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20%26%20Furious%20%282009%29%20-%20Frame%2003.webp",
    answer: "FAST & FURIOUS",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_473",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20%26%20Furious%20%282009%29%20-%20Frame%2007.webp",
    answer: "FAST & FURIOUS",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_474",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20%26%20Furious%20%282009%29%20-%20Frame%2009.webp",
    answer: "FAST & FURIOUS",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_475",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20%26%20Furious%20%282009%29%20-%20Frame%2010.webp",
    answer: "FAST & FURIOUS",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_476",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20%26%20Furious%20%282009%29%20-%20Frame%2011.webp",
    answer: "FAST & FURIOUS",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_477",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20%26%20Furious%206%20%282013%29%20-%20Frame%2007.webp",
    answer: "FAST & FURIOUS 6",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_478",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20%26%20Furious%206%20%282013%29%20-%20Frame%2010.webp",
    answer: "FAST & FURIOUS 6",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_479",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20%26%20Furious%20Presents%20-%20Hobbs%20%26%20Shaw%20%282019%29%20-%20Frame%2001.webp",
    answer: "FAST & FURIOUS PRESENTS - HOBBS & SHAW",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_480",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20%26%20Furious%20Presents%20-%20Hobbs%20%26%20Shaw%20%282019%29%20-%20Frame%2002.webp",
    answer: "FAST & FURIOUS PRESENTS - HOBBS & SHAW",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_481",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20%26%20Furious%20Presents%20-%20Hobbs%20%26%20Shaw%20%282019%29%20-%20Frame%2003.webp",
    answer: "FAST & FURIOUS PRESENTS - HOBBS & SHAW",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_482",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20%26%20Furious%20Presents%20-%20Hobbs%20%26%20Shaw%20%282019%29%20-%20Frame%2004.webp",
    answer: "FAST & FURIOUS PRESENTS - HOBBS & SHAW",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_483",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20%26%20Furious%20Presents%20-%20Hobbs%20%26%20Shaw%20%282019%29%20-%20Frame%2005.webp",
    answer: "FAST & FURIOUS PRESENTS - HOBBS & SHAW",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_484",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20%26%20Furious%20Presents%20-%20Hobbs%20%26%20Shaw%20%282019%29%20-%20Frame%2006.webp",
    answer: "FAST & FURIOUS PRESENTS - HOBBS & SHAW",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_485",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20%26%20Furious%20Presents%20-%20Hobbs%20%26%20Shaw%20%282019%29%20-%20Frame%2007.webp",
    answer: "FAST & FURIOUS PRESENTS - HOBBS & SHAW",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_486",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20%26%20Furious%20Presents%20-%20Hobbs%20%26%20Shaw%20%282019%29%20-%20Frame%2009.webp",
    answer: "FAST & FURIOUS PRESENTS - HOBBS & SHAW",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_487",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20%26%20Furious%20Presents%20-%20Hobbs%20%26%20Shaw%20%282019%29%20-%20Frame%2010.webp",
    answer: "FAST & FURIOUS PRESENTS - HOBBS & SHAW",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_488",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20%26%20Furious%20Presents%20-%20Hobbs%20%26%20Shaw%20%282019%29%20-%20Frame%2011.webp",
    answer: "FAST & FURIOUS PRESENTS - HOBBS & SHAW",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_489",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20Five%20%282011%29%20-%20Frame%2002.webp",
    answer: "FAST FIVE",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_490",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20Five%20%282011%29%20-%20Frame%2004.webp",
    answer: "FAST FIVE",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_491",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20Five%20%282011%29%20-%20Frame%2005.webp",
    answer: "FAST FIVE",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_492",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20Five%20%282011%29%20-%20Frame%2007.webp",
    answer: "FAST FIVE",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_493",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20X%20%282023%29%20-%20Frame%2001.webp",
    answer: "FAST X",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_494",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20X%20%282023%29%20-%20Frame%2002.webp",
    answer: "FAST X",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_495",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20X%20%282023%29%20-%20Frame%2003.webp",
    answer: "FAST X",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_496",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20X%20%282023%29%20-%20Frame%2004.webp",
    answer: "FAST X",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_497",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20X%20%282023%29%20-%20Frame%2005.webp",
    answer: "FAST X",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_498",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20X%20%282023%29%20-%20Frame%2006.webp",
    answer: "FAST X",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_499",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20X%20%282023%29%20-%20Frame%2007.webp",
    answer: "FAST X",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_500",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20X%20%282023%29%20-%20Frame%2008.webp",
    answer: "FAST X",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_501",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20X%20%282023%29%20-%20Frame%2009.webp",
    answer: "FAST X",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_502",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fast%20X%20%282023%29%20-%20Frame%2010.webp",
    answer: "FAST X",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_503",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fight%20Club%20%281999%29%20-%20Frame%2001.webp",
    answer: "FIGHT CLUB",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_504",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fight%20Club%20%281999%29%20-%20Frame%2002.webp",
    answer: "FIGHT CLUB",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_505",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fight%20Club%20%281999%29%20-%20Frame%2008.webp",
    answer: "FIGHT CLUB",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_506",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fight%20Club%20%281999%29%20-%20Frame%2009.webp",
    answer: "FIGHT CLUB",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_507",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fight%20Club%20%281999%29%20-%20Frame%2010.webp",
    answer: "FIGHT CLUB",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_508",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fight%20Club%20%281999%29%20-%20Frame%2011.webp",
    answer: "FIGHT CLUB",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_509",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fighter%20%282024%29%20-%20Frame%2001.webp",
    answer: "FIGHTER",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_510",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fighter%20%282024%29%20-%20Frame%2002.webp",
    answer: "FIGHTER",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_511",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fighter%20%282024%29%20-%20Frame%2003.webp",
    answer: "FIGHTER",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_512",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fitoor%20%282016%29%20-%20Frame%2001.webp",
    answer: "FITOOR",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_513",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fitoor%20%282016%29%20-%20Frame%2002.webp",
    answer: "FITOOR",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_514",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Fitoor%20%282016%29%20-%20Frame%2003.webp",
    answer: "FITOOR",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_515",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Forrest%20Gump%20%281994%29%20-%20Frame%2002.webp",
    answer: "FORREST GUMP",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_516",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Forrest%20Gump%20%281994%29%20-%20Frame%2003.webp",
    answer: "FORREST GUMP",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_517",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Forrest%20Gump%20%281994%29%20-%20Frame%2006.webp",
    answer: "FORREST GUMP",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_518",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Forrest%20Gump%20%281994%29%20-%20Frame%2007.webp",
    answer: "FORREST GUMP",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_519",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Forrest%20Gump%20%281994%29%20-%20Frame%2008.webp",
    answer: "FORREST GUMP",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_520",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Forrest%20Gump%20%281994%29%20-%20Frame%2009.webp",
    answer: "FORREST GUMP",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_521",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Forrest%20Gump%20%281994%29%20-%20Frame%2010.webp",
    answer: "FORREST GUMP",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_522",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Forrest%20Gump%20%281994%29%20-%20Frame%2011.webp",
    answer: "FORREST GUMP",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_523",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Full%20Metal%20Jacket%20%281987%29%20-%20Frame%2001.webp",
    answer: "FULL METAL JACKET",
    year: "1987",
    tag: "classic"
  },
  {
    id: "f_524",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Full%20Metal%20Jacket%20%281987%29%20-%20Frame%2004.webp",
    answer: "FULL METAL JACKET",
    year: "1987",
    tag: "classic"
  },
  {
    id: "f_525",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Full%20Metal%20Jacket%20%281987%29%20-%20Frame%2005.webp",
    answer: "FULL METAL JACKET",
    year: "1987",
    tag: "classic"
  },
  {
    id: "f_526",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Full%20Metal%20Jacket%20%281987%29%20-%20Frame%2006.webp",
    answer: "FULL METAL JACKET",
    year: "1987",
    tag: "classic"
  },
  {
    id: "f_527",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Full%20Metal%20Jacket%20%281987%29%20-%20Frame%2007.webp",
    answer: "FULL METAL JACKET",
    year: "1987",
    tag: "classic"
  },
  {
    id: "f_528",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Full%20Metal%20Jacket%20%281987%29%20-%20Frame%2008.webp",
    answer: "FULL METAL JACKET",
    year: "1987",
    tag: "classic"
  },
  {
    id: "f_529",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Full%20Metal%20Jacket%20%281987%29%20-%20Frame%2009.webp",
    answer: "FULL METAL JACKET",
    year: "1987",
    tag: "classic"
  },
  {
    id: "f_530",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Full%20Metal%20Jacket%20%281987%29%20-%20Frame%2010.webp",
    answer: "FULL METAL JACKET",
    year: "1987",
    tag: "classic"
  },
  {
    id: "f_531",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Full%20Metal%20Jacket%20%281987%29%20-%20Frame%2011.webp",
    answer: "FULL METAL JACKET",
    year: "1987",
    tag: "classic"
  },
  {
    id: "f_532",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Furious%207%20%282015%29%20-%20Frame%2002.webp",
    answer: "FURIOUS 7",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_533",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Furious%207%20%282015%29%20-%20Frame%2003.webp",
    answer: "FURIOUS 7",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_534",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Furious%207%20%282015%29%20-%20Frame%2005.webp",
    answer: "FURIOUS 7",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_535",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Furious%207%20%282015%29%20-%20Frame%2006.webp",
    answer: "FURIOUS 7",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_536",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Furious%207%20%282015%29%20-%20Frame%2007.webp",
    answer: "FURIOUS 7",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_537",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Furious%207%20%282015%29%20-%20Frame%2008.webp",
    answer: "FURIOUS 7",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_538",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Furious%207%20%282015%29%20-%20Frame%2011.webp",
    answer: "FURIOUS 7",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_539",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/GOAT%20-%20The%20Greatest%20of%20ALL%20Time%20%282024%29%20-%20Frame%2001.webp",
    answer: "GOAT - THE GREATEST OF ALL TIME",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_540",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/GOAT%20-%20The%20Greatest%20of%20ALL%20Time%20%282024%29%20-%20Frame%2002.webp",
    answer: "GOAT - THE GREATEST OF ALL TIME",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_541",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Gandhari%20%282026%29%20-%20Frame%2001.webp",
    answer: "GANDHARI",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_542",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Gandhari%20%282026%29%20-%20Frame%2002.webp",
    answer: "GANDHARI",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_543",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Gandhari%20%282026%29%20-%20Frame%2003.webp",
    answer: "GANDHARI",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_544",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Garuda%20Gamana%20Vrishabha%20Vahana%20%282021%29%20-%20Frame%2001.webp",
    answer: "GARUDA GAMANA VRISHABHA VAHANA",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_545",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Garuda%20Gamana%20Vrishabha%20Vahana%20%282021%29%20-%20Frame%2002.webp",
    answer: "GARUDA GAMANA VRISHABHA VAHANA",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_546",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Garuda%20Gamana%20Vrishabha%20Vahana%20%282021%29%20-%20Frame%2003.webp",
    answer: "GARUDA GAMANA VRISHABHA VAHANA",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_547",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ghamasaan%20%282026%29%20-%20Frame%2001.webp",
    answer: "GHAMASAAN",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_548",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ghamasaan%20%282026%29%20-%20Frame%2002.webp",
    answer: "GHAMASAAN",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_549",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ghamasaan%20%282026%29%20-%20Frame%2003.webp",
    answer: "GHAMASAAN",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_550",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ghost%20%282023%29%20-%20Frame%2001.webp",
    answer: "GHOST",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_551",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ghost%20%282023%29%20-%20Frame%2002.webp",
    answer: "GHOST",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_552",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ghost%20%282023%29%20-%20Frame%2003.webp",
    answer: "GHOST",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_553",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ghost%20Rider%20%282007%29%20-%20Frame%2001.webp",
    answer: "GHOST RIDER",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_554",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ghost%20Rider%20%282007%29%20-%20Frame%2005.webp",
    answer: "GHOST RIDER",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_555",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ghost%20Rider%20%282007%29%20-%20Frame%2007.webp",
    answer: "GHOST RIDER",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_556",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ghost%20Rider%20%282007%29%20-%20Frame%2009.webp",
    answer: "GHOST RIDER",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_557",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Gladiator%20%282000%29%20-%20Frame%2011.webp",
    answer: "GLADIATOR",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_558",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Godari%20Gattupaina%20%282026%29%20-%20Frame%2001.webp",
    answer: "GODARI GATTUPAINA",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_559",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Godari%20Gattupaina%20%282026%29%20-%20Frame%2002.webp",
    answer: "GODARI GATTUPAINA",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_560",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Godari%20Gattupaina%20%282026%29%20-%20Frame%2003.webp",
    answer: "GODARI GATTUPAINA",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_561",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Godzilla%20vs.%20Kong%20%282021%29%20-%20Frame%2011.webp",
    answer: "GODZILLA VS. KONG",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_562",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Golam%20%282024%29%20-%20Frame%2001.webp",
    answer: "GOLAM",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_563",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Golam%20%282024%29%20-%20Frame%2002.webp",
    answer: "GOLAM",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_564",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Golam%20%282024%29%20-%20Frame%2003.webp",
    answer: "GOLAM",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_565",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Gone%20Girl%20%282014%29%20-%20Frame%2003.webp",
    answer: "GONE GIRL",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_566",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Goodfellas%20%281990%29%20-%20Frame%2002.webp",
    answer: "GOODFELLAS",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_567",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Goodfellas%20%281990%29%20-%20Frame%2003.webp",
    answer: "GOODFELLAS",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_568",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Goodfellas%20%281990%29%20-%20Frame%2004.webp",
    answer: "GOODFELLAS",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_569",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Goodfellas%20%281990%29%20-%20Frame%2005.webp",
    answer: "GOODFELLAS",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_570",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Goodfellas%20%281990%29%20-%20Frame%2006.webp",
    answer: "GOODFELLAS",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_571",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Goodfellas%20%281990%29%20-%20Frame%2007.webp",
    answer: "GOODFELLAS",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_572",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Goodfellas%20%281990%29%20-%20Frame%2008.webp",
    answer: "GOODFELLAS",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_573",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Goodfellas%20%281990%29%20-%20Frame%2009.webp",
    answer: "GOODFELLAS",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_574",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Guardians%20of%20the%20Galaxy%20%282014%29%20-%20Frame%2003.webp",
    answer: "GUARDIANS OF THE GALAXY",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_575",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Guardians%20of%20the%20Galaxy%20%282014%29%20-%20Frame%2004.webp",
    answer: "GUARDIANS OF THE GALAXY",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_576",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Guardians%20of%20the%20Galaxy%20%282014%29%20-%20Frame%2011.webp",
    answer: "GUARDIANS OF THE GALAXY",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_577",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Guardians%20of%20the%20Galaxy%20Vol.%203%20%282023%29%20-%20Frame%2001.webp",
    answer: "GUARDIANS OF THE GALAXY VOL. 3",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_578",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Guardians%20of%20the%20Galaxy%20Vol.%203%20%282023%29%20-%20Frame%2002.webp",
    answer: "GUARDIANS OF THE GALAXY VOL. 3",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_579",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Guardians%20of%20the%20Galaxy%20Vol.%203%20%282023%29%20-%20Frame%2003.webp",
    answer: "GUARDIANS OF THE GALAXY VOL. 3",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_580",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Guardians%20of%20the%20Galaxy%20Vol.%203%20%282023%29%20-%20Frame%2004.webp",
    answer: "GUARDIANS OF THE GALAXY VOL. 3",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_581",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Guardians%20of%20the%20Galaxy%20Vol.%203%20%282023%29%20-%20Frame%2005.webp",
    answer: "GUARDIANS OF THE GALAXY VOL. 3",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_582",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Guardians%20of%20the%20Galaxy%20Vol.%203%20%282023%29%20-%20Frame%2006.webp",
    answer: "GUARDIANS OF THE GALAXY VOL. 3",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_583",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Guardians%20of%20the%20Galaxy%20Vol.%203%20%282023%29%20-%20Frame%2008.webp",
    answer: "GUARDIANS OF THE GALAXY VOL. 3",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_584",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Guardians%20of%20the%20Galaxy%20Vol.%203%20%282023%29%20-%20Frame%2009.webp",
    answer: "GUARDIANS OF THE GALAXY VOL. 3",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_585",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Guardians%20of%20the%20Galaxy%20Vol.%203%20%282023%29%20-%20Frame%2010.webp",
    answer: "GUARDIANS OF THE GALAXY VOL. 3",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_586",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Guardians%20of%20the%20Galaxy%20Vol.%203%20%282023%29%20-%20Frame%2011.webp",
    answer: "GUARDIANS OF THE GALAXY VOL. 3",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_587",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Guntur%20Kaaram%20%282024%29%20-%20Frame%2001.webp",
    answer: "GUNTUR KAARAM",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_588",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Guntur%20Kaaram%20%282024%29%20-%20Frame%2002.webp",
    answer: "GUNTUR KAARAM",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_589",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Guntur%20Kaaram%20%282024%29%20-%20Frame%2003.webp",
    answer: "GUNTUR KAARAM",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_590",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Guruvayoor%20Ambalanadayil%20%282024%29%20-%20Frame%2001.webp",
    answer: "GURUVAYOOR AMBALANADAYIL",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_591",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Guruvayoor%20Ambalanadayil%20%282024%29%20-%20Frame%2002.webp",
    answer: "GURUVAYOOR AMBALANADAYIL",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_592",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/HIT%20-%20The%20First%20Case%20%282020%29%20-%20Frame%2001.webp",
    answer: "HIT - THE FIRST CASE",
    year: "2020",
    tag: "modern"
  },
  {
    id: "f_593",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/HIT%20-%20The%20First%20Case%20%282020%29%20-%20Frame%2002.webp",
    answer: "HIT - THE FIRST CASE",
    year: "2020",
    tag: "modern"
  },
  {
    id: "f_594",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/HIT%20-%20The%20First%20Case%20%282020%29%20-%20Frame%2003.webp",
    answer: "HIT - THE FIRST CASE",
    year: "2020",
    tag: "modern"
  },
  {
    id: "f_595",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Hai%20Jawani%20Toh%20Ishq%20Hona%20Hai%20%282026%29%20-%20Frame%2001.webp",
    answer: "HAI JAWANI TOH ISHQ HONA HAI",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_596",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Hai%20Jawani%20Toh%20Ishq%20Hona%20Hai%20%282026%29%20-%20Frame%2002.webp",
    answer: "HAI JAWANI TOH ISHQ HONA HAI",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_597",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Hai%20Jawani%20Toh%20Ishq%20Hona%20Hai%20%282026%29%20-%20Frame%2003.webp",
    answer: "HAI JAWANI TOH ISHQ HONA HAI",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_598",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Chamber%20of%20Secrets%20%282002%29%20-%20Frame%2002.webp",
    answer: "HARRY POTTER AND THE CHAMBER OF SECRETS",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_599",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Chamber%20of%20Secrets%20%282002%29%20-%20Frame%2003.webp",
    answer: "HARRY POTTER AND THE CHAMBER OF SECRETS",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_600",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Chamber%20of%20Secrets%20%282002%29%20-%20Frame%2005.webp",
    answer: "HARRY POTTER AND THE CHAMBER OF SECRETS",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_601",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Chamber%20of%20Secrets%20%282002%29%20-%20Frame%2006.webp",
    answer: "HARRY POTTER AND THE CHAMBER OF SECRETS",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_602",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Chamber%20of%20Secrets%20%282002%29%20-%20Frame%2007.webp",
    answer: "HARRY POTTER AND THE CHAMBER OF SECRETS",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_603",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Chamber%20of%20Secrets%20%282002%29%20-%20Frame%2008.webp",
    answer: "HARRY POTTER AND THE CHAMBER OF SECRETS",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_604",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Chamber%20of%20Secrets%20%282002%29%20-%20Frame%2011.webp",
    answer: "HARRY POTTER AND THE CHAMBER OF SECRETS",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_605",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Deathly%20Hallows%20-%20Part%201%20%282010%29%20-%20Frame%2001.webp",
    answer: "HARRY POTTER AND THE DEATHLY HALLOWS - PART 1",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_606",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Deathly%20Hallows%20-%20Part%201%20%282010%29%20-%20Frame%2002.webp",
    answer: "HARRY POTTER AND THE DEATHLY HALLOWS - PART 1",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_607",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Deathly%20Hallows%20-%20Part%201%20%282010%29%20-%20Frame%2003.webp",
    answer: "HARRY POTTER AND THE DEATHLY HALLOWS - PART 1",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_608",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Deathly%20Hallows%20-%20Part%201%20%282010%29%20-%20Frame%2006.webp",
    answer: "HARRY POTTER AND THE DEATHLY HALLOWS - PART 1",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_609",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Deathly%20Hallows%20-%20Part%202%20%282011%29%20-%20Frame%2002.webp",
    answer: "HARRY POTTER AND THE DEATHLY HALLOWS - PART 2",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_610",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Deathly%20Hallows%20-%20Part%202%20%282011%29%20-%20Frame%2010.webp",
    answer: "HARRY POTTER AND THE DEATHLY HALLOWS - PART 2",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_611",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Goblet%20of%20Fire%20%282005%29%20-%20Frame%2001.webp",
    answer: "HARRY POTTER AND THE GOBLET OF FIRE",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_612",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Goblet%20of%20Fire%20%282005%29%20-%20Frame%2004.webp",
    answer: "HARRY POTTER AND THE GOBLET OF FIRE",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_613",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Goblet%20of%20Fire%20%282005%29%20-%20Frame%2008.webp",
    answer: "HARRY POTTER AND THE GOBLET OF FIRE",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_614",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Goblet%20of%20Fire%20%282005%29%20-%20Frame%2009.webp",
    answer: "HARRY POTTER AND THE GOBLET OF FIRE",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_615",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Half-Blood%20Prince%20%282009%29%20-%20Frame%2001.webp",
    answer: "HARRY POTTER AND THE HALF-BLOOD PRINCE",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_616",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Half-Blood%20Prince%20%282009%29%20-%20Frame%2002.webp",
    answer: "HARRY POTTER AND THE HALF-BLOOD PRINCE",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_617",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Half-Blood%20Prince%20%282009%29%20-%20Frame%2010.webp",
    answer: "HARRY POTTER AND THE HALF-BLOOD PRINCE",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_618",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Order%20of%20the%20Phoenix%20%282007%29%20-%20Frame%2005.webp",
    answer: "HARRY POTTER AND THE ORDER OF THE PHOENIX",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_619",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Prisoner%20of%20Azkaban%20%282004%29%20-%20Frame%2001.webp",
    answer: "HARRY POTTER AND THE PRISONER OF AZKABAN",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_620",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Prisoner%20of%20Azkaban%20%282004%29%20-%20Frame%2002.webp",
    answer: "HARRY POTTER AND THE PRISONER OF AZKABAN",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_621",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Prisoner%20of%20Azkaban%20%282004%29%20-%20Frame%2005.webp",
    answer: "HARRY POTTER AND THE PRISONER OF AZKABAN",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_622",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Prisoner%20of%20Azkaban%20%282004%29%20-%20Frame%2007.webp",
    answer: "HARRY POTTER AND THE PRISONER OF AZKABAN",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_623",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Prisoner%20of%20Azkaban%20%282004%29%20-%20Frame%2009.webp",
    answer: "HARRY POTTER AND THE PRISONER OF AZKABAN",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_624",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Prisoner%20of%20Azkaban%20%282004%29%20-%20Frame%2010.webp",
    answer: "HARRY POTTER AND THE PRISONER OF AZKABAN",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_625",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Prisoner%20of%20Azkaban%20%282004%29%20-%20Frame%2011.webp",
    answer: "HARRY POTTER AND THE PRISONER OF AZKABAN",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_626",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Sorcerer%27s%20Stone%20%282001%29%20-%20Frame%2001.webp",
    answer: "HARRY POTTER AND THE SORCERER'S STONE",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_627",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Sorcerer%27s%20Stone%20%282001%29%20-%20Frame%2003.webp",
    answer: "HARRY POTTER AND THE SORCERER'S STONE",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_628",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Sorcerer%27s%20Stone%20%282001%29%20-%20Frame%2004.webp",
    answer: "HARRY POTTER AND THE SORCERER'S STONE",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_629",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Sorcerer%27s%20Stone%20%282001%29%20-%20Frame%2005.webp",
    answer: "HARRY POTTER AND THE SORCERER'S STONE",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_630",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Sorcerer%27s%20Stone%20%282001%29%20-%20Frame%2006.webp",
    answer: "HARRY POTTER AND THE SORCERER'S STONE",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_631",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Sorcerer%27s%20Stone%20%282001%29%20-%20Frame%2008.webp",
    answer: "HARRY POTTER AND THE SORCERER'S STONE",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_632",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Sorcerer%27s%20Stone%20%282001%29%20-%20Frame%2009.webp",
    answer: "HARRY POTTER AND THE SORCERER'S STONE",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_633",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Harry%20Potter%20and%20the%20Sorcerer%27s%20Stone%20%282001%29%20-%20Frame%2011.webp",
    answer: "HARRY POTTER AND THE SORCERER'S STONE",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_634",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Head%20Bush%20%282022%29%20-%20Frame%2001.webp",
    answer: "HEAD BUSH",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_635",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Head%20Bush%20%282022%29%20-%20Frame%2002.webp",
    answer: "HEAD BUSH",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_636",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Head%20Bush%20%282022%29%20-%20Frame%2003.webp",
    answer: "HEAD BUSH",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_637",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Heer%20Sara%20%282026%29%20-%20Frame%2001.webp",
    answer: "HEER SARA",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_638",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Heer%20Sara%20%282026%29%20-%20Frame%2002.webp",
    answer: "HEER SARA",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_639",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Heer%20Sara%20%282026%29%20-%20Frame%2003.webp",
    answer: "HEER SARA",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_640",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Her%20%282013%29%20-%20Frame%2001.webp",
    answer: "HER",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_641",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Her%20%282013%29%20-%20Frame%2007.webp",
    answer: "HER",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_642",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Her%20%282013%29%20-%20Frame%2008.webp",
    answer: "HER",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_643",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Her%20%282013%29%20-%20Frame%2009.webp",
    answer: "HER",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_644",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Hi%20Nanna%20%282023%29%20-%20Frame%2001.webp",
    answer: "HI NANNA",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_645",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Hi%20Nanna%20%282023%29%20-%20Frame%2002.webp",
    answer: "HI NANNA",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_646",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Hi%20Nanna%20%282023%29%20-%20Frame%2003.webp",
    answer: "HI NANNA",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_647",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Howl%27s%20Moving%20Castle%20%282004%29%20-%20Frame%2001.webp",
    answer: "HOWL'S MOVING CASTLE",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_648",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Howl%27s%20Moving%20Castle%20%282004%29%20-%20Frame%2002.webp",
    answer: "HOWL'S MOVING CASTLE",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_649",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Howl%27s%20Moving%20Castle%20%282004%29%20-%20Frame%2003.webp",
    answer: "HOWL'S MOVING CASTLE",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_650",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Howl%27s%20Moving%20Castle%20%282004%29%20-%20Frame%2004.webp",
    answer: "HOWL'S MOVING CASTLE",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_651",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Howl%27s%20Moving%20Castle%20%282004%29%20-%20Frame%2005.webp",
    answer: "HOWL'S MOVING CASTLE",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_652",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Howl%27s%20Moving%20Castle%20%282004%29%20-%20Frame%2006.webp",
    answer: "HOWL'S MOVING CASTLE",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_653",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Howl%27s%20Moving%20Castle%20%282004%29%20-%20Frame%2007.webp",
    answer: "HOWL'S MOVING CASTLE",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_654",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Howl%27s%20Moving%20Castle%20%282004%29%20-%20Frame%2008.webp",
    answer: "HOWL'S MOVING CASTLE",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_655",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Howl%27s%20Moving%20Castle%20%282004%29%20-%20Frame%2009.webp",
    answer: "HOWL'S MOVING CASTLE",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_656",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Howl%27s%20Moving%20Castle%20%282004%29%20-%20Frame%2010.webp",
    answer: "HOWL'S MOVING CASTLE",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_657",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Hulk%20%282003%29%20-%20Frame%2006.webp",
    answer: "HULK",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_658",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Hulk%20%282003%29%20-%20Frame%2007.webp",
    answer: "HULK",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_659",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/I%20Nobody%20%282026%29%20-%20Frame%2001.webp",
    answer: "I NOBODY",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_660",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/I%20Nobody%20%282026%29%20-%20Frame%2002.webp",
    answer: "I NOBODY",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_661",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/I%20Nobody%20%282026%29%20-%20Frame%2003.webp",
    answer: "I NOBODY",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_662",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Idhayam%20Murali%20%282026%29%20-%20Frame%2001.webp",
    answer: "IDHAYAM MURALI",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_663",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Idhayam%20Murali%20%282026%29%20-%20Frame%2002.webp",
    answer: "IDHAYAM MURALI",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_664",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Idhayam%20Murali%20%282026%29%20-%20Frame%2003.webp",
    answer: "IDHAYAM MURALI",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_665",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/In%20the%20Mood%20for%20Love%20%282000%29%20-%20Frame%2011.webp",
    answer: "IN THE MOOD FOR LOVE",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_666",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Inception%20%282010%29%20-%20Frame%2003.webp",
    answer: "INCEPTION",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_667",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Inception%20%282010%29%20-%20Frame%2004.webp",
    answer: "INCEPTION",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_668",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Inception%20%282010%29%20-%20Frame%2006.webp",
    answer: "INCEPTION",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_669",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Inception%20%282010%29%20-%20Frame%2008.webp",
    answer: "INCEPTION",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_670",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Inception%20%282010%29%20-%20Frame%2010.webp",
    answer: "INCEPTION",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_671",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Indra%20%282002%29%20-%20Frame%2001.webp",
    answer: "INDRA",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_672",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Indra%20%282002%29%20-%20Frame%2002.webp",
    answer: "INDRA",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_673",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Indra%20%282002%29%20-%20Frame%2003.webp",
    answer: "INDRA",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_674",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Inglourious%20Basterds%20%282009%29%20-%20Frame%2001.webp",
    answer: "INGLOURIOUS BASTERDS",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_675",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Inglourious%20Basterds%20%282009%29%20-%20Frame%2002.webp",
    answer: "INGLOURIOUS BASTERDS",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_676",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Inglourious%20Basterds%20%282009%29%20-%20Frame%2003.webp",
    answer: "INGLOURIOUS BASTERDS",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_677",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Inglourious%20Basterds%20%282009%29%20-%20Frame%2004.webp",
    answer: "INGLOURIOUS BASTERDS",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_678",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Inglourious%20Basterds%20%282009%29%20-%20Frame%2005.webp",
    answer: "INGLOURIOUS BASTERDS",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_679",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Inglourious%20Basterds%20%282009%29%20-%20Frame%2009.webp",
    answer: "INGLOURIOUS BASTERDS",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_680",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Inglourious%20Basterds%20%282009%29%20-%20Frame%2010.webp",
    answer: "INGLOURIOUS BASTERDS",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_681",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Interstellar%20%282014%29%20-%20Frame%2004.webp",
    answer: "INTERSTELLAR",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_682",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Interstellar%20%282014%29%20-%20Frame%2011.webp",
    answer: "INTERSTELLAR",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_683",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Iron%20Man%20%282008%29%20-%20Frame%2004.webp",
    answer: "IRON MAN",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_684",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Iron%20Man%20%282008%29%20-%20Frame%2005.webp",
    answer: "IRON MAN",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_685",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Iron%20Man%20%282008%29%20-%20Frame%2006.webp",
    answer: "IRON MAN",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_686",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Iron%20Man%20%282008%29%20-%20Frame%2007.webp",
    answer: "IRON MAN",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_687",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Iron%20Man%20%282008%29%20-%20Frame%2010.webp",
    answer: "IRON MAN",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_688",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Iron%20Man%20%282008%29%20-%20Frame%2011.webp",
    answer: "IRON MAN",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_689",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Iron%20Man%202%20%282010%29%20-%20Frame%2001.webp",
    answer: "IRON MAN 2",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_690",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Iron%20Man%202%20%282010%29%20-%20Frame%2002.webp",
    answer: "IRON MAN 2",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_691",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Iron%20Man%202%20%282010%29%20-%20Frame%2003.webp",
    answer: "IRON MAN 2",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_692",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Iron%20Man%202%20%282010%29%20-%20Frame%2004.webp",
    answer: "IRON MAN 2",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_693",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Iron%20Man%202%20%282010%29%20-%20Frame%2005.webp",
    answer: "IRON MAN 2",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_694",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Iron%20Man%202%20%282010%29%20-%20Frame%2006.webp",
    answer: "IRON MAN 2",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_695",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Iron%20Man%202%20%282010%29%20-%20Frame%2007.webp",
    answer: "IRON MAN 2",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_696",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Iron%20Man%202%20%282010%29%20-%20Frame%2008.webp",
    answer: "IRON MAN 2",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_697",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Iron%20Man%202%20%282010%29%20-%20Frame%2009.webp",
    answer: "IRON MAN 2",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_698",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Iron%20Man%202%20%282010%29%20-%20Frame%2010.webp",
    answer: "IRON MAN 2",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_699",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Iron%20Man%202%20%282010%29%20-%20Frame%2011.webp",
    answer: "IRON MAN 2",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_700",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Iron%20Man%203%20%282013%29%20-%20Frame%2003.webp",
    answer: "IRON MAN 3",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_701",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Iron%20Man%203%20%282013%29%20-%20Frame%2004.webp",
    answer: "IRON MAN 3",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_702",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Iron%20Man%203%20%282013%29%20-%20Frame%2005.webp",
    answer: "IRON MAN 3",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_703",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Iron%20Man%203%20%282013%29%20-%20Frame%2006.webp",
    answer: "IRON MAN 3",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_704",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Iron%20Man%203%20%282013%29%20-%20Frame%2011.webp",
    answer: "IRON MAN 3",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_705",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Irumudi%20%282026%29%20-%20Frame%2001.webp",
    answer: "IRUMUDI",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_706",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Irumudi%20%282026%29%20-%20Frame%2002.webp",
    answer: "IRUMUDI",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_707",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Irumudi%20%282026%29%20-%20Frame%2003.webp",
    answer: "IRUMUDI",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_708",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jagat%20%282024%29%20-%20Frame%2001.webp",
    answer: "JAGAT",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_709",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jagat%20%282024%29%20-%20Frame%2002.webp",
    answer: "JAGAT",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_710",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jagat%20%282024%29%20-%20Frame%2003.webp",
    answer: "JAGAT",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_711",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jailer%20%282023%29%20-%20Frame%2001.webp",
    answer: "JAILER",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_712",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jailer%20%282023%29%20-%20Frame%2002.webp",
    answer: "JAILER",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_713",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jailer%20%282023%29%20-%20Frame%2003.webp",
    answer: "JAILER",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_714",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jana%20Gana%20Mana%20%282022%29%20-%20Frame%2001.webp",
    answer: "JANA GANA MANA",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_715",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jana%20Gana%20Mana%20%282022%29%20-%20Frame%2002.webp",
    answer: "JANA GANA MANA",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_716",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jana%20Gana%20Mana%20%282022%29%20-%20Frame%2003.webp",
    answer: "JANA GANA MANA",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_717",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jana%20Nayagan%20%282026%29%20-%20Frame%2001.webp",
    answer: "JANA NAYAGAN",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_718",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jana%20Nayagan%20%282026%29%20-%20Frame%2002.webp",
    answer: "JANA NAYAGAN",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_719",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jana%20Nayagan%20%282026%29%20-%20Frame%2003.webp",
    answer: "JANA NAYAGAN",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_720",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jatt%20Juliet%203%20%282024%29%20-%20Frame%2001.webp",
    answer: "JATT JULIET 3",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_721",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jatt%20Juliet%203%20%282024%29%20-%20Frame%2002.webp",
    answer: "JATT JULIET 3",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_722",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jawan%20%282023%29%20-%20Frame%2001.webp",
    answer: "JAWAN",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_723",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jawan%20%282023%29%20-%20Frame%2002.webp",
    answer: "JAWAN",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_724",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jawan%20%282023%29%20-%20Frame%2003.webp",
    answer: "JAWAN",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_725",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jaws%20%281975%29%20-%20Frame%2001.webp",
    answer: "JAWS",
    year: "1975",
    tag: "classic"
  },
  {
    id: "f_726",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jaws%20%281975%29%20-%20Frame%2002.webp",
    answer: "JAWS",
    year: "1975",
    tag: "classic"
  },
  {
    id: "f_727",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jaws%20%281975%29%20-%20Frame%2006.webp",
    answer: "JAWS",
    year: "1975",
    tag: "classic"
  },
  {
    id: "f_728",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jaws%20%281975%29%20-%20Frame%2007.webp",
    answer: "JAWS",
    year: "1975",
    tag: "classic"
  },
  {
    id: "f_729",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jaws%20%281975%29%20-%20Frame%2008.webp",
    answer: "JAWS",
    year: "1975",
    tag: "classic"
  },
  {
    id: "f_730",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jaws%20%281975%29%20-%20Frame%2009.webp",
    answer: "JAWS",
    year: "1975",
    tag: "classic"
  },
  {
    id: "f_731",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jaws%20%281975%29%20-%20Frame%2010.webp",
    answer: "JAWS",
    year: "1975",
    tag: "classic"
  },
  {
    id: "f_732",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jaws%20%281975%29%20-%20Frame%2011.webp",
    answer: "JAWS",
    year: "1975",
    tag: "classic"
  },
  {
    id: "f_733",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jeet%20Ki%20Zid%20%282026%29%20-%20Frame%2001.webp",
    answer: "JEET KI ZID",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_734",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jeet%20Ki%20Zid%20%282026%29%20-%20Frame%2002.webp",
    answer: "JEET KI ZID",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_735",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jeet%20Ki%20Zid%20%282026%29%20-%20Frame%2003.webp",
    answer: "JEET KI ZID",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_736",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jigarthanda%20DoubleX%20%282023%29%20-%20Frame%2001.webp",
    answer: "JIGARTHANDA DOUBLEX",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_737",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jigarthanda%20DoubleX%20%282023%29%20-%20Frame%2002.webp",
    answer: "JIGARTHANDA DOUBLEX",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_738",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jigarthanda%20DoubleX%20%282023%29%20-%20Frame%2003.webp",
    answer: "JIGARTHANDA DOUBLEX",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_739",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/John%20Wick%20%282014%29%20-%20Frame%2003.webp",
    answer: "JOHN WICK",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_740",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/John%20Wick%20%282014%29%20-%20Frame%2004.webp",
    answer: "JOHN WICK",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_741",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/John%20Wick%20%282014%29%20-%20Frame%2005.webp",
    answer: "JOHN WICK",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_742",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/John%20Wick%20%282014%29%20-%20Frame%2007.webp",
    answer: "JOHN WICK",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_743",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/John%20Wick%20%282014%29%20-%20Frame%2008.webp",
    answer: "JOHN WICK",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_744",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/John%20Wick%20-%20Chapter%202%20%282017%29%20-%20Frame%2003.webp",
    answer: "JOHN WICK - CHAPTER 2",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_745",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/John%20Wick%20-%20Chapter%202%20%282017%29%20-%20Frame%2005.webp",
    answer: "JOHN WICK - CHAPTER 2",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_746",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/John%20Wick%20-%20Chapter%202%20%282017%29%20-%20Frame%2009.webp",
    answer: "JOHN WICK - CHAPTER 2",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_747",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/John%20Wick%20-%20Chapter%203%20-%20Parabellum%20%282019%29%20-%20Frame%2005.webp",
    answer: "JOHN WICK - CHAPTER 3 - PARABELLUM",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_748",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/John%20Wick%20-%20Chapter%203%20-%20Parabellum%20%282019%29%20-%20Frame%2007.webp",
    answer: "JOHN WICK - CHAPTER 3 - PARABELLUM",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_749",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/John%20Wick%20-%20Chapter%203%20-%20Parabellum%20%282019%29%20-%20Frame%2008.webp",
    answer: "JOHN WICK - CHAPTER 3 - PARABELLUM",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_750",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/John%20Wick%20-%20Chapter%203%20-%20Parabellum%20%282019%29%20-%20Frame%2009.webp",
    answer: "JOHN WICK - CHAPTER 3 - PARABELLUM",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_751",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/John%20Wick%20-%20Chapter%203%20-%20Parabellum%20%282019%29%20-%20Frame%2011.webp",
    answer: "JOHN WICK - CHAPTER 3 - PARABELLUM",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_752",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/John%20Wick%20-%20Chapter%204%20%282023%29%20-%20Frame%2001.webp",
    answer: "JOHN WICK - CHAPTER 4",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_753",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/John%20Wick%20-%20Chapter%204%20%282023%29%20-%20Frame%2003.webp",
    answer: "JOHN WICK - CHAPTER 4",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_754",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/John%20Wick%20-%20Chapter%204%20%282023%29%20-%20Frame%2004.webp",
    answer: "JOHN WICK - CHAPTER 4",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_755",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/John%20Wick%20-%20Chapter%204%20%282023%29%20-%20Frame%2005.webp",
    answer: "JOHN WICK - CHAPTER 4",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_756",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/John%20Wick%20-%20Chapter%204%20%282023%29%20-%20Frame%2006.webp",
    answer: "JOHN WICK - CHAPTER 4",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_757",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/John%20Wick%20-%20Chapter%204%20%282023%29%20-%20Frame%2007.webp",
    answer: "JOHN WICK - CHAPTER 4",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_758",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/John%20Wick%20-%20Chapter%204%20%282023%29%20-%20Frame%2009.webp",
    answer: "JOHN WICK - CHAPTER 4",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_759",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/John%20Wick%20-%20Chapter%204%20%282023%29%20-%20Frame%2010.webp",
    answer: "JOHN WICK - CHAPTER 4",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_760",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jumper%20%282026%29%20-%20Frame%2001.webp",
    answer: "JUMPER",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_761",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jumper%20%282026%29%20-%20Frame%2002.webp",
    answer: "JUMPER",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_762",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jumper%20%282026%29%20-%20Frame%2003.webp",
    answer: "JUMPER",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_763",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20Park%20%281993%29%20-%20Frame%2002.webp",
    answer: "JURASSIC PARK",
    year: "1993",
    tag: "classic"
  },
  {
    id: "f_764",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20Park%20%281993%29%20-%20Frame%2003.webp",
    answer: "JURASSIC PARK",
    year: "1993",
    tag: "classic"
  },
  {
    id: "f_765",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20Park%20%281993%29%20-%20Frame%2004.webp",
    answer: "JURASSIC PARK",
    year: "1993",
    tag: "classic"
  },
  {
    id: "f_766",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20Park%20%281993%29%20-%20Frame%2005.webp",
    answer: "JURASSIC PARK",
    year: "1993",
    tag: "classic"
  },
  {
    id: "f_767",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20Park%20%281993%29%20-%20Frame%2006.webp",
    answer: "JURASSIC PARK",
    year: "1993",
    tag: "classic"
  },
  {
    id: "f_768",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20Park%20%281993%29%20-%20Frame%2009.webp",
    answer: "JURASSIC PARK",
    year: "1993",
    tag: "classic"
  },
  {
    id: "f_769",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20Park%20%281993%29%20-%20Frame%2012.webp",
    answer: "JURASSIC PARK",
    year: "1993",
    tag: "classic"
  },
  {
    id: "f_770",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20Park%20III%20%282001%29%20-%20Frame%2005.webp",
    answer: "JURASSIC PARK III",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_771",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20Park%20III%20%282001%29%20-%20Frame%2008.webp",
    answer: "JURASSIC PARK III",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_772",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20Park%20III%20%282001%29%20-%20Frame%2009.webp",
    answer: "JURASSIC PARK III",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_773",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20Park%20III%20%282001%29%20-%20Frame%2010.webp",
    answer: "JURASSIC PARK III",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_774",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20Park%20III%20%282001%29%20-%20Frame%2011.webp",
    answer: "JURASSIC PARK III",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_775",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20World%20%282015%29%20-%20Frame%2003.webp",
    answer: "JURASSIC WORLD",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_776",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20World%20%282015%29%20-%20Frame%2004.webp",
    answer: "JURASSIC WORLD",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_777",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20World%20%282015%29%20-%20Frame%2005.webp",
    answer: "JURASSIC WORLD",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_778",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20World%20%282015%29%20-%20Frame%2007.webp",
    answer: "JURASSIC WORLD",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_779",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20World%20%282015%29%20-%20Frame%2009.webp",
    answer: "JURASSIC WORLD",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_780",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20World%20%282015%29%20-%20Frame%2011.webp",
    answer: "JURASSIC WORLD",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_781",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20World%20-%20Fallen%20Kingdom%20%282018%29%20-%20Frame%2001.webp",
    answer: "JURASSIC WORLD - FALLEN KINGDOM",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_782",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20World%20-%20Fallen%20Kingdom%20%282018%29%20-%20Frame%2002.webp",
    answer: "JURASSIC WORLD - FALLEN KINGDOM",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_783",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20World%20-%20Fallen%20Kingdom%20%282018%29%20-%20Frame%2003.webp",
    answer: "JURASSIC WORLD - FALLEN KINGDOM",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_784",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20World%20-%20Fallen%20Kingdom%20%282018%29%20-%20Frame%2004.webp",
    answer: "JURASSIC WORLD - FALLEN KINGDOM",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_785",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20World%20-%20Fallen%20Kingdom%20%282018%29%20-%20Frame%2005.webp",
    answer: "JURASSIC WORLD - FALLEN KINGDOM",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_786",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20World%20-%20Fallen%20Kingdom%20%282018%29%20-%20Frame%2008.webp",
    answer: "JURASSIC WORLD - FALLEN KINGDOM",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_787",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20World%20-%20Fallen%20Kingdom%20%282018%29%20-%20Frame%2009.webp",
    answer: "JURASSIC WORLD - FALLEN KINGDOM",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_788",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20World%20-%20Fallen%20Kingdom%20%282018%29%20-%20Frame%2011.webp",
    answer: "JURASSIC WORLD - FALLEN KINGDOM",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_789",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20World%20Dominion%20%282022%29%20-%20Frame%2006.webp",
    answer: "JURASSIC WORLD DOMINION",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_790",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20World%20Dominion%20%282022%29%20-%20Frame%2007.webp",
    answer: "JURASSIC WORLD DOMINION",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_791",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20World%20Dominion%20%282022%29%20-%20Frame%2008.webp",
    answer: "JURASSIC WORLD DOMINION",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_792",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20World%20Dominion%20%282022%29%20-%20Frame%2010.webp",
    answer: "JURASSIC WORLD DOMINION",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_793",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Jurassic%20World%20Dominion%20%282022%29%20-%20Frame%2011.webp",
    answer: "JURASSIC WORLD DOMINION",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_794",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/KGF%20-%20Chapter%201%20%282018%29%20-%20Frame%2001.webp",
    answer: "KGF - CHAPTER 1",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_795",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/KGF%20-%20Chapter%201%20%282018%29%20-%20Frame%2002.webp",
    answer: "KGF - CHAPTER 1",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_796",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/KGF%20-%20Chapter%201%20%282018%29%20-%20Frame%2003.webp",
    answer: "KGF - CHAPTER 1",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_797",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/KGF%20-%20Chapter%202%20%282022%29%20-%20Frame%2001.webp",
    answer: "KGF - CHAPTER 2",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_798",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/KGF%20-%20Chapter%202%20%282022%29%20-%20Frame%2002.webp",
    answer: "KGF - CHAPTER 2",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_799",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/KGF%20-%20Chapter%202%20%282022%29%20-%20Frame%2003.webp",
    answer: "KGF - CHAPTER 2",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_800",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kaathal%20The%20Core%20%282023%29%20-%20Frame%2001.webp",
    answer: "KAATHAL THE CORE",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_801",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kaathal%20The%20Core%20%282023%29%20-%20Frame%2002.webp",
    answer: "KAATHAL THE CORE",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_802",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kaathal%20The%20Core%20%282023%29%20-%20Frame%2003.webp",
    answer: "KAATHAL THE CORE",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_803",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kahan%20Shuru%20Kahan%20Khatam%20%282024%29%20-%20Frame%2001.webp",
    answer: "KAHAN SHURU KAHAN KHATAM",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_804",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kahan%20Shuru%20Kahan%20Khatam%20%282024%29%20-%20Frame%2002.webp",
    answer: "KAHAN SHURU KAHAN KHATAM",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_805",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kahan%20Shuru%20Kahan%20Khatam%20%282024%29%20-%20Frame%2003.webp",
    answer: "KAHAN SHURU KAHAN KHATAM",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_806",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kaho%20Naa%20Pyaar%20Hai%20%282000%29%20-%20Frame%2001.webp",
    answer: "KAHO NAA PYAAR HAI",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_807",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kaho%20Naa%20Pyaar%20Hai%20%282000%29%20-%20Frame%2002.webp",
    answer: "KAHO NAA PYAAR HAI",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_808",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kaho%20Naa%20Pyaar%20Hai%20%282000%29%20-%20Frame%2003.webp",
    answer: "KAHO NAA PYAAR HAI",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_809",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kalki%202898-AD%20%282024%29%20-%20Frame%2001.webp",
    answer: "KALKI 2898-AD",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_810",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kalki%202898-AD%20%282024%29%20-%20Frame%2002.webp",
    answer: "KALKI 2898-AD",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_811",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kalki%202898-AD%20%282024%29%20-%20Frame%2003.webp",
    answer: "KALKI 2898-AD",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_812",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kannur%20Squad%20%282023%29%20-%20Frame%2001.webp",
    answer: "KANNUR SQUAD",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_813",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kannur%20Squad%20%282023%29%20-%20Frame%2002.webp",
    answer: "KANNUR SQUAD",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_814",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kannur%20Squad%20%282023%29%20-%20Frame%2003.webp",
    answer: "KANNUR SQUAD",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_815",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kara%20%282026%29%20-%20Frame%2001.webp",
    answer: "KARA",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_816",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kara%20%282026%29%20-%20Frame%2002.webp",
    answer: "KARA",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_817",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kara%20%282026%29%20-%20Frame%2003.webp",
    answer: "KARA",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_818",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Karikaada%20%282026%29%20-%20Frame%2001.webp",
    answer: "KARIKAADA",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_819",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Karikaada%20%282026%29%20-%20Frame%2002.webp",
    answer: "KARIKAADA",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_820",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Karikaada%20%282026%29%20-%20Frame%2003.webp",
    answer: "KARIKAADA",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_821",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Karthikeya%202%20%282022%29%20-%20Frame%2001.webp",
    answer: "KARTHIKEYA 2",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_822",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Karthikeya%202%20%282022%29%20-%20Frame%2002.webp",
    answer: "KARTHIKEYA 2",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_823",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Karthikeya%202%20%282022%29%20-%20Frame%2003.webp",
    answer: "KARTHIKEYA 2",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_824",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Karuppu%20%282026%29%20-%20Frame%2001.webp",
    answer: "KARUPPU",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_825",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Karuppu%20%282026%29%20-%20Frame%2002.webp",
    answer: "KARUPPU",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_826",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Karuppu%20%282026%29%20-%20Frame%2003.webp",
    answer: "KARUPPU",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_827",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kattalan%20%282026%29%20-%20Frame%2001.webp",
    answer: "KATTALAN",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_828",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kattalan%20%282026%29%20-%20Frame%2002.webp",
    answer: "KATTALAN",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_829",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kattalan%20%282026%29%20-%20Frame%2003.webp",
    answer: "KATTALAN",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_830",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Khalifa%20%282026%29%20-%20Frame%2001.webp",
    answer: "KHALIFA",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_831",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Khalifa%20%282026%29%20-%20Frame%2002.webp",
    answer: "KHALIFA",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_832",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Khalifa%20%282026%29%20-%20Frame%2003.webp",
    answer: "KHALIFA",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_833",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kill%20Bill%20-%20Vol.%201%20%282003%29%20-%20Frame%2001.webp",
    answer: "KILL BILL - VOL. 1",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_834",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kill%20Bill%20-%20Vol.%201%20%282003%29%20-%20Frame%2002.webp",
    answer: "KILL BILL - VOL. 1",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_835",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kill%20Bill%20-%20Vol.%201%20%282003%29%20-%20Frame%2003.webp",
    answer: "KILL BILL - VOL. 1",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_836",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kill%20Bill%20-%20Vol.%201%20%282003%29%20-%20Frame%2005.webp",
    answer: "KILL BILL - VOL. 1",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_837",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kill%20Bill%20-%20Vol.%201%20%282003%29%20-%20Frame%2006.webp",
    answer: "KILL BILL - VOL. 1",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_838",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kill%20Bill%20-%20Vol.%201%20%282003%29%20-%20Frame%2007.webp",
    answer: "KILL BILL - VOL. 1",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_839",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kill%20Bill%20-%20Vol.%201%20%282003%29%20-%20Frame%2009.webp",
    answer: "KILL BILL - VOL. 1",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_840",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kill%20Bill%20-%20Vol.%201%20%282003%29%20-%20Frame%2010.webp",
    answer: "KILL BILL - VOL. 1",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_841",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kill%20Bill%20-%20Vol.%202%20%282004%29%20-%20Frame%2001.webp",
    answer: "KILL BILL - VOL. 2",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_842",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kill%20Bill%20-%20Vol.%202%20%282004%29%20-%20Frame%2002.webp",
    answer: "KILL BILL - VOL. 2",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_843",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kill%20Bill%20-%20Vol.%202%20%282004%29%20-%20Frame%2003.webp",
    answer: "KILL BILL - VOL. 2",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_844",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kill%20Bill%20-%20Vol.%202%20%282004%29%20-%20Frame%2004.webp",
    answer: "KILL BILL - VOL. 2",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_845",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kill%20Bill%20-%20Vol.%202%20%282004%29%20-%20Frame%2005.webp",
    answer: "KILL BILL - VOL. 2",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_846",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kill%20Bill%20-%20Vol.%202%20%282004%29%20-%20Frame%2006.webp",
    answer: "KILL BILL - VOL. 2",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_847",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kill%20Bill%20-%20Vol.%202%20%282004%29%20-%20Frame%2007.webp",
    answer: "KILL BILL - VOL. 2",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_848",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kill%20Bill%20-%20Vol.%202%20%282004%29%20-%20Frame%2008.webp",
    answer: "KILL BILL - VOL. 2",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_849",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kill%20Bill%20-%20Vol.%202%20%282004%29%20-%20Frame%2009.webp",
    answer: "KILL BILL - VOL. 2",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_850",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kill%20Bill%20-%20Vol.%202%20%282004%29%20-%20Frame%2010.webp",
    answer: "KILL BILL - VOL. 2",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_851",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kill%20Bill%20-%20Vol.%202%20%282004%29%20-%20Frame%2011.webp",
    answer: "KILL BILL - VOL. 2",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_852",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kingdom%20of%20the%20Planet%20of%20the%20Apes%20%282024%29%20-%20Frame%2001.webp",
    answer: "KINGDOM OF THE PLANET OF THE APES",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_853",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kingdom%20of%20the%20Planet%20of%20the%20Apes%20%282024%29%20-%20Frame%2002.webp",
    answer: "KINGDOM OF THE PLANET OF THE APES",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_854",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kingdom%20of%20the%20Planet%20of%20the%20Apes%20%282024%29%20-%20Frame%2003.webp",
    answer: "KINGDOM OF THE PLANET OF THE APES",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_855",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kingdom%20of%20the%20Planet%20of%20the%20Apes%20%282024%29%20-%20Frame%2004.webp",
    answer: "KINGDOM OF THE PLANET OF THE APES",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_856",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kingdom%20of%20the%20Planet%20of%20the%20Apes%20%282024%29%20-%20Frame%2005.webp",
    answer: "KINGDOM OF THE PLANET OF THE APES",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_857",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kingdom%20of%20the%20Planet%20of%20the%20Apes%20%282024%29%20-%20Frame%2006.webp",
    answer: "KINGDOM OF THE PLANET OF THE APES",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_858",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kingdom%20of%20the%20Planet%20of%20the%20Apes%20%282024%29%20-%20Frame%2010.webp",
    answer: "KINGDOM OF THE PLANET OF THE APES",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_859",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kingdom%20of%20the%20Planet%20of%20the%20Apes%20%282024%29%20-%20Frame%2011.webp",
    answer: "KINGDOM OF THE PLANET OF THE APES",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_860",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kishkindha%20Kaandam%20%282024%29%20-%20Frame%2001.webp",
    answer: "KISHKINDHA KAANDAM",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_861",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kishkindha%20Kaandam%20%282024%29%20-%20Frame%2002.webp",
    answer: "KISHKINDHA KAANDAM",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_862",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kishkindha%20Kaandam%20%282024%29%20-%20Frame%2003.webp",
    answer: "KISHKINDHA KAANDAM",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_863",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Krrish%20%282006%29%20-%20Frame%2001.webp",
    answer: "KRRISH",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_864",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Krrish%20%282006%29%20-%20Frame%2002.webp",
    answer: "KRRISH",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_865",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Krrish%20%282006%29%20-%20Frame%2003.webp",
    answer: "KRRISH",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_866",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Krrish%203%20%282013%29%20-%20Frame%2001.webp",
    answer: "KRRISH 3",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_867",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Krrish%203%20%282013%29%20-%20Frame%2002.webp",
    answer: "KRRISH 3",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_868",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Krrish%203%20%282013%29%20-%20Frame%2003.webp",
    answer: "KRRISH 3",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_869",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kushi%20%282023%29%20-%20Frame%2001.webp",
    answer: "KUSHI",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_870",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Kushi%20%282023%29%20-%20Frame%2002.webp",
    answer: "KUSHI",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_871",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/LENiN%20%282026%29%20-%20Frame%2001.webp",
    answer: "LENIN",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_872",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/LENiN%20%282026%29%20-%20Frame%2002.webp",
    answer: "LENIN",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_873",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/LENiN%20%282026%29%20-%20Frame%2003.webp",
    answer: "LENIN",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_874",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/LEO%20%282023%29%20-%20Frame%2001.webp",
    answer: "LEO",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_875",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/LEO%20%282023%29%20-%20Frame%2002.webp",
    answer: "LEO",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_876",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/LEO%20%282023%29%20-%20Frame%2003.webp",
    answer: "LEO",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_877",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/La%20La%20Land%20%282016%29%20-%20Frame%2001.webp",
    answer: "LA LA LAND",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_878",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/La%20La%20Land%20%282016%29%20-%20Frame%2002.webp",
    answer: "LA LA LAND",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_879",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/La%20La%20Land%20%282016%29%20-%20Frame%2005.webp",
    answer: "LA LA LAND",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_880",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/La%20La%20Land%20%282016%29%20-%20Frame%2008.webp",
    answer: "LA LA LAND",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_881",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Laapataa%20Ladies%20%282024%29%20-%20Frame%2001.webp",
    answer: "LAAPATAA LADIES",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_882",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Laapataa%20Ladies%20%282024%29%20-%20Frame%2002.webp",
    answer: "LAAPATAA LADIES",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_883",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Laapataa%20Ladies%20%282024%29%20-%20Frame%2003.webp",
    answer: "LAAPATAA LADIES",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_884",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Lage%20Raho%20Munna%20Bhai%20%282006%29%20-%20Frame%2001.webp",
    answer: "LAGE RAHO MUNNA BHAI",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_885",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Lage%20Raho%20Munna%20Bhai%20%282006%29%20-%20Frame%2002.webp",
    answer: "LAGE RAHO MUNNA BHAI",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_886",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Lage%20Raho%20Munna%20Bhai%20%282006%29%20-%20Frame%2003.webp",
    answer: "LAGE RAHO MUNNA BHAI",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_887",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Life%20Is%20Beautiful%20%281997%29%20-%20Frame%2001.webp",
    answer: "LIFE IS BEAUTIFUL",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_888",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Life%20Is%20Beautiful%20%281997%29%20-%20Frame%2002.webp",
    answer: "LIFE IS BEAUTIFUL",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_889",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Life%20Is%20Beautiful%20%281997%29%20-%20Frame%2003.webp",
    answer: "LIFE IS BEAUTIFUL",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_890",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Life%20Is%20Beautiful%20%281997%29%20-%20Frame%2004.webp",
    answer: "LIFE IS BEAUTIFUL",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_891",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Life%20Is%20Beautiful%20%281997%29%20-%20Frame%2005.webp",
    answer: "LIFE IS BEAUTIFUL",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_892",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Life%20Is%20Beautiful%20%281997%29%20-%20Frame%2006.webp",
    answer: "LIFE IS BEAUTIFUL",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_893",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Life%20Is%20Beautiful%20%281997%29%20-%20Frame%2007.webp",
    answer: "LIFE IS BEAUTIFUL",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_894",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Life%20Is%20Beautiful%20%281997%29%20-%20Frame%2009.webp",
    answer: "LIFE IS BEAUTIFUL",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_895",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Life%20Is%20Beautiful%20%281997%29%20-%20Frame%2010.webp",
    answer: "LIFE IS BEAUTIFUL",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_896",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Life%20Is%20Beautiful%20%281997%29%20-%20Frame%2011.webp",
    answer: "LIFE IS BEAUTIFUL",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_897",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Logan%20%282017%29%20-%20Frame%2001.webp",
    answer: "LOGAN",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_898",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Logan%20%282017%29%20-%20Frame%2002.webp",
    answer: "LOGAN",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_899",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Logan%20%282017%29%20-%20Frame%2003.webp",
    answer: "LOGAN",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_900",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Logan%20%282017%29%20-%20Frame%2012.webp",
    answer: "LOGAN",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_901",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Love%20in%20Vietnam%20%282025%29%20-%20Frame%2001.webp",
    answer: "LOVE IN VIETNAM",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_902",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Love%20in%20Vietnam%20%282025%29%20-%20Frame%2002.webp",
    answer: "LOVE IN VIETNAM",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_903",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Love%20in%20Vietnam%20%282025%29%20-%20Frame%2003.webp",
    answer: "LOVE IN VIETNAM",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_904",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Lover%20%282024%29%20-%20Frame%2001.webp",
    answer: "LOVER",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_905",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Lover%20%282024%29%20-%20Frame%2002.webp",
    answer: "LOVER",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_906",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Lover%20%282024%29%20-%20Frame%2003.webp",
    answer: "LOVER",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_907",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Lucky%20Baskhar%20%282024%29%20-%20Frame%2001.webp",
    answer: "LUCKY BASKHAR",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_908",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Lucky%20Baskhar%20%282024%29%20-%20Frame%2002.webp",
    answer: "LUCKY BASKHAR",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_909",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Lucky%20Baskhar%20%282024%29%20-%20Frame%2003.webp",
    answer: "LUCKY BASKHAR",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_910",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Lust%20Stories%20%282018%29%20-%20Frame%2001.webp",
    answer: "LUST STORIES",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_911",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Lust%20Stories%20%282018%29%20-%20Frame%2002.webp",
    answer: "LUST STORIES",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_912",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Lust%20Stories%20%282018%29%20-%20Frame%2003.webp",
    answer: "LUST STORIES",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_913",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Lust%20Stories%202%20%282023%29%20-%20Frame%2001.webp",
    answer: "LUST STORIES 2",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_914",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Lust%20Stories%202%20%282023%29%20-%20Frame%2002.webp",
    answer: "LUST STORIES 2",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_915",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Lust%20Stories%202%20%282023%29%20-%20Frame%2003.webp",
    answer: "LUST STORIES 2",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_916",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Lust%20Stories%203%20%282026%29%20-%20Frame%2001.webp",
    answer: "LUST STORIES 3",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_917",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Lust%20Stories%203%20%282026%29%20-%20Frame%2002.webp",
    answer: "LUST STORIES 3",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_918",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Lust%20Stories%203%20%282026%29%20-%20Frame%2003.webp",
    answer: "LUST STORIES 3",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_919",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/L%C3%A9on%20-%20The%20Professional%20%281994%29%20-%20Frame%2001.webp",
    answer: "LÉON - THE PROFESSIONAL",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_920",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/L%C3%A9on%20-%20The%20Professional%20%281994%29%20-%20Frame%2002.webp",
    answer: "LÉON - THE PROFESSIONAL",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_921",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/L%C3%A9on%20-%20The%20Professional%20%281994%29%20-%20Frame%2003.webp",
    answer: "LÉON - THE PROFESSIONAL",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_922",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/L%C3%A9on%20-%20The%20Professional%20%281994%29%20-%20Frame%2004.webp",
    answer: "LÉON - THE PROFESSIONAL",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_923",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/L%C3%A9on%20-%20The%20Professional%20%281994%29%20-%20Frame%2005.webp",
    answer: "LÉON - THE PROFESSIONAL",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_924",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/L%C3%A9on%20-%20The%20Professional%20%281994%29%20-%20Frame%2006.webp",
    answer: "LÉON - THE PROFESSIONAL",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_925",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/L%C3%A9on%20-%20The%20Professional%20%281994%29%20-%20Frame%2007.webp",
    answer: "LÉON - THE PROFESSIONAL",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_926",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/L%C3%A9on%20-%20The%20Professional%20%281994%29%20-%20Frame%2008.webp",
    answer: "LÉON - THE PROFESSIONAL",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_927",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/L%C3%A9on%20-%20The%20Professional%20%281994%29%20-%20Frame%2009.webp",
    answer: "LÉON - THE PROFESSIONAL",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_928",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/L%C3%A9on%20-%20The%20Professional%20%281994%29%20-%20Frame%2010.webp",
    answer: "LÉON - THE PROFESSIONAL",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_929",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/L%C3%A9on%20-%20The%20Professional%20%281994%29%20-%20Frame%2011.webp",
    answer: "LÉON - THE PROFESSIONAL",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_930",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Maa%20Inti%20Bangaram%20%282026%29%20-%20Frame%2001.webp",
    answer: "MAA INTI BANGARAM",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_931",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Maa%20Inti%20Bangaram%20%282026%29%20-%20Frame%2002.webp",
    answer: "MAA INTI BANGARAM",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_932",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Maa%20Inti%20Bangaram%20%282026%29%20-%20Frame%2003.webp",
    answer: "MAA INTI BANGARAM",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_933",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mad%20Max%20-%20Fury%20Road%20%282015%29%20-%20Frame%2001.webp",
    answer: "MAD MAX - FURY ROAD",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_934",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mad%20Max%20-%20Fury%20Road%20%282015%29%20-%20Frame%2003.webp",
    answer: "MAD MAX - FURY ROAD",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_935",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mad%20Max%20-%20Fury%20Road%20%282015%29%20-%20Frame%2005.webp",
    answer: "MAD MAX - FURY ROAD",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_936",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mad%20Max%20-%20Fury%20Road%20%282015%29%20-%20Frame%2006.webp",
    answer: "MAD MAX - FURY ROAD",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_937",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mad%20Max%20-%20Fury%20Road%20%282015%29%20-%20Frame%2007.webp",
    answer: "MAD MAX - FURY ROAD",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_938",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mad%20Max%20-%20Fury%20Road%20%282015%29%20-%20Frame%2008.webp",
    answer: "MAD MAX - FURY ROAD",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_939",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mad%20Max%20-%20Fury%20Road%20%282015%29%20-%20Frame%2009.webp",
    answer: "MAD MAX - FURY ROAD",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_940",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mad%20Max%20-%20Fury%20Road%20%282015%29%20-%20Frame%2010.webp",
    answer: "MAD MAX - FURY ROAD",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_941",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mad%20Max%20-%20Fury%20Road%20%282015%29%20-%20Frame%2011.webp",
    answer: "MAD MAX - FURY ROAD",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_942",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mad%20Max%20-%20Fury%20Road%20%282015%29%20-%20Frame%2012.webp",
    answer: "MAD MAX - FURY ROAD",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_943",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Madhuvidhu%20%282026%29%20-%20Frame%2001.webp",
    answer: "MADHUVIDHU",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_944",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Madhuvidhu%20%282026%29%20-%20Frame%2002.webp",
    answer: "MADHUVIDHU",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_945",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Madhuvidhu%20%282026%29%20-%20Frame%2003.webp",
    answer: "MADHUVIDHU",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_946",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/MahaRaja%20%282024%29%20-%20Frame%2001.webp",
    answer: "MAHARAJA",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_947",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/MahaRaja%20%282024%29%20-%20Frame%2002.webp",
    answer: "MAHARAJA",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_948",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/MahaRaja%20%282024%29%20-%20Frame%2003.webp",
    answer: "MAHARAJA",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_949",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mahaan%20%282022%29%20-%20Frame%2001.webp",
    answer: "MAHAAN",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_950",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mahaan%20%282022%29%20-%20Frame%2002.webp",
    answer: "MAHAAN",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_951",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mahaan%20%282022%29%20-%20Frame%2003.webp",
    answer: "MAHAAN",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_952",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Maharshi%20%282019%29%20-%20Frame%2001.webp",
    answer: "MAHARSHI",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_953",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Maharshi%20%282019%29%20-%20Frame%2002.webp",
    answer: "MAHARSHI",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_954",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Maharshi%20%282019%29%20-%20Frame%2003.webp",
    answer: "MAHARSHI",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_955",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Main%20Actor%20Nahin%20Hoon%20%282026%29%20-%20Frame%2001.webp",
    answer: "MAIN ACTOR NAHIN HOON",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_956",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Main%20Actor%20Nahin%20Hoon%20%282026%29%20-%20Frame%2002.webp",
    answer: "MAIN ACTOR NAHIN HOON",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_957",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Main%20Actor%20Nahin%20Hoon%20%282026%29%20-%20Frame%2003.webp",
    answer: "MAIN ACTOR NAHIN HOON",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_958",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Main%20Ladega%20%282024%29%20-%20Frame%2001.webp",
    answer: "MAIN LADEGA",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_959",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Main%20Ladega%20%282024%29%20-%20Frame%2002.webp",
    answer: "MAIN LADEGA",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_960",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Main%20Ladega%20%282024%29%20-%20Frame%2003.webp",
    answer: "MAIN LADEGA",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_961",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Main%20Vaapas%20Aaunga%20%282026%29%20-%20Frame%2001.webp",
    answer: "MAIN VAAPAS AAUNGA",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_962",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Main%20Vaapas%20Aaunga%20%282026%29%20-%20Frame%2002.webp",
    answer: "MAIN VAAPAS AAUNGA",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_963",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Main%20Vaapas%20Aaunga%20%282026%29%20-%20Frame%2003.webp",
    answer: "MAIN VAAPAS AAUNGA",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_964",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Malik%20%282021%29%20-%20Frame%2001.webp",
    answer: "MALIK",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_965",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Malik%20%282021%29%20-%20Frame%2002.webp",
    answer: "MALIK",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_966",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Malik%20%282021%29%20-%20Frame%2003.webp",
    answer: "MALIK",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_967",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Manjummel%20Boys%20%282024%29%20-%20Frame%2001.webp",
    answer: "MANJUMMEL BOYS",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_968",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Manjummel%20Boys%20%282024%29%20-%20Frame%2002.webp",
    answer: "MANJUMMEL BOYS",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_969",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Manjummel%20Boys%20%282024%29%20-%20Frame%2003.webp",
    answer: "MANJUMMEL BOYS",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_970",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mark%20%282025%29%20-%20Frame%2001.webp",
    answer: "MARK",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_971",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mark%20%282025%29%20-%20Frame%2002.webp",
    answer: "MARK",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_972",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mark%20%282025%29%20-%20Frame%2003.webp",
    answer: "MARK",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_973",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mark%20Antony%20%282023%29%20-%20Frame%2001.webp",
    answer: "MARK ANTONY",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_974",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mark%20Antony%20%282023%29%20-%20Frame%2002.webp",
    answer: "MARK ANTONY",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_975",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mark%20Antony%20%282023%29%20-%20Frame%2003.webp",
    answer: "MARK ANTONY",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_976",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Martin%20%282024%29%20-%20Frame%2001.webp",
    answer: "MARTIN",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_977",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Martin%20%282024%29%20-%20Frame%2002.webp",
    answer: "MARTIN",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_978",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Martin%20%282024%29%20-%20Frame%2003.webp",
    answer: "MARTIN",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_979",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Master%20%282021%29%20-%20Frame%2001.webp",
    answer: "MASTER",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_980",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Master%20%282021%29%20-%20Frame%2002.webp",
    answer: "MASTER",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_981",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Master%20%282021%29%20-%20Frame%2003.webp",
    answer: "MASTER",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_982",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Meiyazhagan%20%282024%29%20-%20Frame%2001.webp",
    answer: "MEIYAZHAGAN",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_983",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Meiyazhagan%20%282024%29%20-%20Frame%2002.webp",
    answer: "MEIYAZHAGAN",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_984",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Meiyazhagan%20%282024%29%20-%20Frame%2003.webp",
    answer: "MEIYAZHAGAN",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_985",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Memento%20%282000%29%20-%20Frame%2001.webp",
    answer: "MEMENTO",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_986",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Memento%20%282000%29%20-%20Frame%2002.webp",
    answer: "MEMENTO",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_987",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Memento%20%282000%29%20-%20Frame%2003.webp",
    answer: "MEMENTO",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_988",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Memento%20%282000%29%20-%20Frame%2004.webp",
    answer: "MEMENTO",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_989",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Memento%20%282000%29%20-%20Frame%2005.webp",
    answer: "MEMENTO",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_990",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Memento%20%282000%29%20-%20Frame%2007.webp",
    answer: "MEMENTO",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_991",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Memento%20%282000%29%20-%20Frame%2008.webp",
    answer: "MEMENTO",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_992",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Memento%20%282000%29%20-%20Frame%2010.webp",
    answer: "MEMENTO",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_993",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Memento%20%282000%29%20-%20Frame%2011.webp",
    answer: "MEMENTO",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_994",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Meri%20Pyaari%20Bindu%20%282017%29%20-%20Frame%2001.webp",
    answer: "MERI PYAARI BINDU",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_995",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Meri%20Pyaari%20Bindu%20%282017%29%20-%20Frame%2002.webp",
    answer: "MERI PYAARI BINDU",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_996",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Meri%20Pyaari%20Bindu%20%282017%29%20-%20Frame%2003.webp",
    answer: "MERI PYAARI BINDU",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_997",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Minnal%20Murali%20%282021%29%20-%20Frame%2001.webp",
    answer: "MINNAL MURALI",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_998",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Minnal%20Murali%20%282021%29%20-%20Frame%2002.webp",
    answer: "MINNAL MURALI",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_999",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Minnal%20Murali%20%282021%29%20-%20Frame%2003.webp",
    answer: "MINNAL MURALI",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1000",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20%281996%29%20-%20Frame%2003.webp",
    answer: "MISSION - IMPOSSIBLE",
    year: "1996",
    tag: "classic"
  },
  {
    id: "f_1001",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20%281996%29%20-%20Frame%2004.webp",
    answer: "MISSION - IMPOSSIBLE",
    year: "1996",
    tag: "classic"
  },
  {
    id: "f_1002",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20%281996%29%20-%20Frame%2005.webp",
    answer: "MISSION - IMPOSSIBLE",
    year: "1996",
    tag: "classic"
  },
  {
    id: "f_1003",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20-%20Dead%20Reckoning%20%282023%29%20-%20Frame%2001.webp",
    answer: "MISSION - IMPOSSIBLE - DEAD RECKONING",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1004",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20-%20Dead%20Reckoning%20%282023%29%20-%20Frame%2002.webp",
    answer: "MISSION - IMPOSSIBLE - DEAD RECKONING",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1005",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20-%20Dead%20Reckoning%20%282023%29%20-%20Frame%2003.webp",
    answer: "MISSION - IMPOSSIBLE - DEAD RECKONING",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1006",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20-%20Dead%20Reckoning%20%282023%29%20-%20Frame%2004.webp",
    answer: "MISSION - IMPOSSIBLE - DEAD RECKONING",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1007",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20-%20Dead%20Reckoning%20%282023%29%20-%20Frame%2005.webp",
    answer: "MISSION - IMPOSSIBLE - DEAD RECKONING",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1008",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20-%20Dead%20Reckoning%20%282023%29%20-%20Frame%2009.webp",
    answer: "MISSION - IMPOSSIBLE - DEAD RECKONING",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1009",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20-%20Fallout%20%282018%29%20-%20Frame%2001.webp",
    answer: "MISSION - IMPOSSIBLE - FALLOUT",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1010",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20-%20Fallout%20%282018%29%20-%20Frame%2002.webp",
    answer: "MISSION - IMPOSSIBLE - FALLOUT",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1011",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20-%20Fallout%20%282018%29%20-%20Frame%2003.webp",
    answer: "MISSION - IMPOSSIBLE - FALLOUT",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1012",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20-%20Fallout%20%282018%29%20-%20Frame%2004.webp",
    answer: "MISSION - IMPOSSIBLE - FALLOUT",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1013",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20-%20Fallout%20%282018%29%20-%20Frame%2005.webp",
    answer: "MISSION - IMPOSSIBLE - FALLOUT",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1014",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20-%20Fallout%20%282018%29%20-%20Frame%2006.webp",
    answer: "MISSION - IMPOSSIBLE - FALLOUT",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1015",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20-%20Ghost%20Protocol%20%282011%29%20-%20Frame%2004.webp",
    answer: "MISSION - IMPOSSIBLE - GHOST PROTOCOL",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_1016",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20-%20Ghost%20Protocol%20%282011%29%20-%20Frame%2011.webp",
    answer: "MISSION - IMPOSSIBLE - GHOST PROTOCOL",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_1017",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20-%20Rogue%20Nation%20%282015%29%20-%20Frame%2001.webp",
    answer: "MISSION - IMPOSSIBLE - ROGUE NATION",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1018",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20-%20Rogue%20Nation%20%282015%29%20-%20Frame%2002.webp",
    answer: "MISSION - IMPOSSIBLE - ROGUE NATION",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1019",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20-%20Rogue%20Nation%20%282015%29%20-%20Frame%2003.webp",
    answer: "MISSION - IMPOSSIBLE - ROGUE NATION",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1020",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20-%20Rogue%20Nation%20%282015%29%20-%20Frame%2005.webp",
    answer: "MISSION - IMPOSSIBLE - ROGUE NATION",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1021",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20-%20Rogue%20Nation%20%282015%29%20-%20Frame%2006.webp",
    answer: "MISSION - IMPOSSIBLE - ROGUE NATION",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1022",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20-%20Rogue%20Nation%20%282015%29%20-%20Frame%2008.webp",
    answer: "MISSION - IMPOSSIBLE - ROGUE NATION",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1023",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20-%20Rogue%20Nation%20%282015%29%20-%20Frame%2009.webp",
    answer: "MISSION - IMPOSSIBLE - ROGUE NATION",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1024",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20II%20%282000%29%20-%20Frame%2003.webp",
    answer: "MISSION - IMPOSSIBLE II",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_1025",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20II%20%282000%29%20-%20Frame%2004.webp",
    answer: "MISSION - IMPOSSIBLE II",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_1026",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20II%20%282000%29%20-%20Frame%2006.webp",
    answer: "MISSION - IMPOSSIBLE II",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_1027",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20II%20%282000%29%20-%20Frame%2008.webp",
    answer: "MISSION - IMPOSSIBLE II",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_1028",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20II%20%282000%29%20-%20Frame%2009.webp",
    answer: "MISSION - IMPOSSIBLE II",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_1029",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20III%20%282006%29%20-%20Frame%2003.webp",
    answer: "MISSION - IMPOSSIBLE III",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_1030",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20III%20%282006%29%20-%20Frame%2004.webp",
    answer: "MISSION - IMPOSSIBLE III",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_1031",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20III%20%282006%29%20-%20Frame%2006.webp",
    answer: "MISSION - IMPOSSIBLE III",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_1032",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20III%20%282006%29%20-%20Frame%2008.webp",
    answer: "MISSION - IMPOSSIBLE III",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_1033",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20III%20%282006%29%20-%20Frame%2009.webp",
    answer: "MISSION - IMPOSSIBLE III",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_1034",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20III%20%282006%29%20-%20Frame%2010.webp",
    answer: "MISSION - IMPOSSIBLE III",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_1035",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mission%20-%20Impossible%20III%20%282006%29%20-%20Frame%2011.webp",
    answer: "MISSION - IMPOSSIBLE III",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_1036",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mr%20Bachchan%20%282024%29%20-%20Frame%2001.webp",
    answer: "MR BACHCHAN",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_1037",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mr%20Bachchan%20%282024%29%20-%20Frame%2002.webp",
    answer: "MR BACHCHAN",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_1038",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Mr%20Bachchan%20%282024%29%20-%20Frame%2003.webp",
    answer: "MR BACHCHAN",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_1039",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Natasaarvabhowma%20%282019%29%20-%20Frame%2001.webp",
    answer: "NATASAARVABHOWMA",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1040",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Natasaarvabhowma%20%282019%29%20-%20Frame%2002.webp",
    answer: "NATASAARVABHOWMA",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1041",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Natasaarvabhowma%20%282019%29%20-%20Frame%2003.webp",
    answer: "NATASAARVABHOWMA",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1042",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Navras%20Katha%20Collage%20%282024%29%20-%20Frame%2001.webp",
    answer: "NAVRAS KATHA COLLAGE",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_1043",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Navras%20Katha%20Collage%20%282024%29%20-%20Frame%2002.webp",
    answer: "NAVRAS KATHA COLLAGE",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_1044",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Navras%20Katha%20Collage%20%282024%29%20-%20Frame%2003.webp",
    answer: "NAVRAS KATHA COLLAGE",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_1045",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Neru%20%282023%29%20-%20Frame%2001.webp",
    answer: "NERU",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1046",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Neru%20%282023%29%20-%20Frame%2002.webp",
    answer: "NERU",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1047",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Neru%20%282023%29%20-%20Frame%2003.webp",
    answer: "NERU",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1048",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Nilakanta%20%282026%29%20-%20Frame%2001.webp",
    answer: "NILAKANTA",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1049",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Nilakanta%20%282026%29%20-%20Frame%2002.webp",
    answer: "NILAKANTA",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1050",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Nilakanta%20%282026%29%20-%20Frame%2003.webp",
    answer: "NILAKANTA",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1051",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/No%20Country%20for%20Old%20Men%20%282007%29%20-%20Frame%2002.webp",
    answer: "NO COUNTRY FOR OLD MEN",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_1052",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/No%20Country%20for%20Old%20Men%20%282007%29%20-%20Frame%2004.webp",
    answer: "NO COUNTRY FOR OLD MEN",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_1053",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/No%20Country%20for%20Old%20Men%20%282007%29%20-%20Frame%2008.webp",
    answer: "NO COUNTRY FOR OLD MEN",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_1054",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/No%20Country%20for%20Old%20Men%20%282007%29%20-%20Frame%2009.webp",
    answer: "NO COUNTRY FOR OLD MEN",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_1055",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/No%20Time%20to%20Die%20%282021%29%20-%20Frame%2001.webp",
    answer: "NO TIME TO DIE",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1056",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/No%20Time%20to%20Die%20%282021%29%20-%20Frame%2002.webp",
    answer: "NO TIME TO DIE",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1057",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/No%20Time%20to%20Die%20%282021%29%20-%20Frame%2003.webp",
    answer: "NO TIME TO DIE",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1058",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/No%20Time%20to%20Die%20%282021%29%20-%20Frame%2006.webp",
    answer: "NO TIME TO DIE",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1059",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/OMG%202%20%282023%29%20-%20Frame%2001.webp",
    answer: "OMG 2",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1060",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/OMG%202%20%282023%29%20-%20Frame%2002.webp",
    answer: "OMG 2",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1061",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/OMG%202%20%282023%29%20-%20Frame%2003.webp",
    answer: "OMG 2",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1062",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ocean%27s%20Eleven%20%282001%29%20-%20Frame%2011.webp",
    answer: "OCEAN'S ELEVEN",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_1063",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ohh%20My%20Dog%20%282026%29%20-%20Frame%2001.webp",
    answer: "OHH MY DOG",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1064",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ohh%20My%20Dog%20%282026%29%20-%20Frame%2002.webp",
    answer: "OHH MY DOG",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1065",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ohh%20My%20Dog%20%282026%29%20-%20Frame%2003.webp",
    answer: "OHH MY DOG",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1066",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Oldboy%20%282003%29%20-%20Frame%2007.webp",
    answer: "OLDBOY",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_1067",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Oldboy%20%282003%29%20-%20Frame%2009.webp",
    answer: "OLDBOY",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_1068",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Oldboy%20%282003%29%20-%20Frame%2010.webp",
    answer: "OLDBOY",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_1069",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Once%20Upon%20a%20Time%20in%20America%20%281984%29%20-%20Frame%2001.webp",
    answer: "ONCE UPON A TIME IN AMERICA",
    year: "1984",
    tag: "classic"
  },
  {
    id: "f_1070",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Once%20Upon%20a%20Time%20in%20America%20%281984%29%20-%20Frame%2002.webp",
    answer: "ONCE UPON A TIME IN AMERICA",
    year: "1984",
    tag: "classic"
  },
  {
    id: "f_1071",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Once%20Upon%20a%20Time%20in%20America%20%281984%29%20-%20Frame%2003.webp",
    answer: "ONCE UPON A TIME IN AMERICA",
    year: "1984",
    tag: "classic"
  },
  {
    id: "f_1072",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Once%20Upon%20a%20Time%20in%20America%20%281984%29%20-%20Frame%2004.webp",
    answer: "ONCE UPON A TIME IN AMERICA",
    year: "1984",
    tag: "classic"
  },
  {
    id: "f_1073",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Once%20Upon%20a%20Time%20in%20America%20%281984%29%20-%20Frame%2006.webp",
    answer: "ONCE UPON A TIME IN AMERICA",
    year: "1984",
    tag: "classic"
  },
  {
    id: "f_1074",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Once%20Upon%20a%20Time%20in%20America%20%281984%29%20-%20Frame%2007.webp",
    answer: "ONCE UPON A TIME IN AMERICA",
    year: "1984",
    tag: "classic"
  },
  {
    id: "f_1075",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Once%20Upon%20a%20Time%20in%20America%20%281984%29%20-%20Frame%2008.webp",
    answer: "ONCE UPON A TIME IN AMERICA",
    year: "1984",
    tag: "classic"
  },
  {
    id: "f_1076",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Once%20Upon%20a%20Time%20in%20America%20%281984%29%20-%20Frame%2009.webp",
    answer: "ONCE UPON A TIME IN AMERICA",
    year: "1984",
    tag: "classic"
  },
  {
    id: "f_1077",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Once%20Upon%20a%20Time%20in%20America%20%281984%29%20-%20Frame%2010.webp",
    answer: "ONCE UPON A TIME IN AMERICA",
    year: "1984",
    tag: "classic"
  },
  {
    id: "f_1078",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Once%20Upon%20a%20Time%20in%20America%20%281984%29%20-%20Frame%2011.webp",
    answer: "ONCE UPON A TIME IN AMERICA",
    year: "1984",
    tag: "classic"
  },
  {
    id: "f_1079",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Once%20Upon%20a%20Time%20in%20the%20West%20%281968%29%20-%20Frame%2003.webp",
    answer: "ONCE UPON A TIME IN THE WEST",
    year: "1968",
    tag: "classic"
  },
  {
    id: "f_1080",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Once%20Upon%20a%20Time%20in%20the%20West%20%281968%29%20-%20Frame%2005.webp",
    answer: "ONCE UPON A TIME IN THE WEST",
    year: "1968",
    tag: "classic"
  },
  {
    id: "f_1081",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Once%20Upon%20a%20Time%20in%20the%20West%20%281968%29%20-%20Frame%2007.webp",
    answer: "ONCE UPON A TIME IN THE WEST",
    year: "1968",
    tag: "classic"
  },
  {
    id: "f_1082",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Once%20Upon%20a%20Time%20in%20the%20West%20%281968%29%20-%20Frame%2011.webp",
    answer: "ONCE UPON A TIME IN THE WEST",
    year: "1968",
    tag: "classic"
  },
  {
    id: "f_1083",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/One%20Flew%20Over%20the%20Cuckoo%27s%20Nest%20%281975%29%20-%20Frame%2003.webp",
    answer: "ONE FLEW OVER THE CUCKOO'S NEST",
    year: "1975",
    tag: "classic"
  },
  {
    id: "f_1084",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/One%20Flew%20Over%20the%20Cuckoo%27s%20Nest%20%281975%29%20-%20Frame%2004.webp",
    answer: "ONE FLEW OVER THE CUCKOO'S NEST",
    year: "1975",
    tag: "classic"
  },
  {
    id: "f_1085",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/One%20Flew%20Over%20the%20Cuckoo%27s%20Nest%20%281975%29%20-%20Frame%2005.webp",
    answer: "ONE FLEW OVER THE CUCKOO'S NEST",
    year: "1975",
    tag: "classic"
  },
  {
    id: "f_1086",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/One%20Flew%20Over%20the%20Cuckoo%27s%20Nest%20%281975%29%20-%20Frame%2006.webp",
    answer: "ONE FLEW OVER THE CUCKOO'S NEST",
    year: "1975",
    tag: "classic"
  },
  {
    id: "f_1087",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/One%20Flew%20Over%20the%20Cuckoo%27s%20Nest%20%281975%29%20-%20Frame%2007.webp",
    answer: "ONE FLEW OVER THE CUCKOO'S NEST",
    year: "1975",
    tag: "classic"
  },
  {
    id: "f_1088",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/One%20Flew%20Over%20the%20Cuckoo%27s%20Nest%20%281975%29%20-%20Frame%2009.webp",
    answer: "ONE FLEW OVER THE CUCKOO'S NEST",
    year: "1975",
    tag: "classic"
  },
  {
    id: "f_1089",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/One%20Flew%20Over%20the%20Cuckoo%27s%20Nest%20%281975%29%20-%20Frame%2010.webp",
    answer: "ONE FLEW OVER THE CUCKOO'S NEST",
    year: "1975",
    tag: "classic"
  },
  {
    id: "f_1090",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/One%20Flew%20Over%20the%20Cuckoo%27s%20Nest%20%281975%29%20-%20Frame%2011.webp",
    answer: "ONE FLEW OVER THE CUCKOO'S NEST",
    year: "1975",
    tag: "classic"
  },
  {
    id: "f_1091",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Oppenheimer%20%282023%29%20-%20Frame%2011.webp",
    answer: "OPPENHEIMER",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1092",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Oru%20Durooha%20Saahacharyathil%20%282026%29%20-%20Frame%2001.webp",
    answer: "ORU DUROOHA SAAHACHARYATHIL",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1093",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Oru%20Durooha%20Saahacharyathil%20%282026%29%20-%20Frame%2002.webp",
    answer: "ORU DUROOHA SAAHACHARYATHIL",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1094",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Oru%20Durooha%20Saahacharyathil%20%282026%29%20-%20Frame%2003.webp",
    answer: "ORU DUROOHA SAAHACHARYATHIL",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1095",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pallichattambi%20%282026%29%20-%20Frame%2001.webp",
    answer: "PALLICHATTAMBI",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1096",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pallichattambi%20%282026%29%20-%20Frame%2002.webp",
    answer: "PALLICHATTAMBI",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1097",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pallichattambi%20%282026%29%20-%20Frame%2003.webp",
    answer: "PALLICHATTAMBI",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1098",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pan%27s%20Labyrinth%20%282006%29%20-%20Frame%2001.webp",
    answer: "PAN'S LABYRINTH",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_1099",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pan%27s%20Labyrinth%20%282006%29%20-%20Frame%2002.webp",
    answer: "PAN'S LABYRINTH",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_1100",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pan%27s%20Labyrinth%20%282006%29%20-%20Frame%2010.webp",
    answer: "PAN'S LABYRINTH",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_1101",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pan%27s%20Labyrinth%20%282006%29%20-%20Frame%2011.webp",
    answer: "PAN'S LABYRINTH",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_1102",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Papa%20Yaar%20by%20Zakir%20Khan%20%282026%29%20-%20Frame%2001.webp",
    answer: "PAPA YAAR BY ZAKIR KHAN",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1103",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Papa%20Yaar%20by%20Zakir%20Khan%20%282026%29%20-%20Frame%2002.webp",
    answer: "PAPA YAAR BY ZAKIR KHAN",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1104",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Papa%20Yaar%20by%20Zakir%20Khan%20%282026%29%20-%20Frame%2003.webp",
    answer: "PAPA YAAR BY ZAKIR KHAN",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1105",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Paradha%20%282025%29%20-%20Frame%2001.webp",
    answer: "PARADHA",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_1106",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Paradha%20%282025%29%20-%20Frame%2002.webp",
    answer: "PARADHA",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_1107",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Paradha%20%282025%29%20-%20Frame%2003.webp",
    answer: "PARADHA",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_1108",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Parasite%20%282019%29%20-%20Frame%2002.webp",
    answer: "PARASITE",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1109",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Parasite%20%282019%29%20-%20Frame%2003.webp",
    answer: "PARASITE",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1110",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Parasite%20%282019%29%20-%20Frame%2005.webp",
    answer: "PARASITE",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1111",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Parasite%20%282019%29%20-%20Frame%2006.webp",
    answer: "PARASITE",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1112",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Parasite%20%282019%29%20-%20Frame%2007.webp",
    answer: "PARASITE",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1113",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Parasite%20%282019%29%20-%20Frame%2008.webp",
    answer: "PARASITE",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1114",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Parasite%20%282019%29%20-%20Frame%2009.webp",
    answer: "PARASITE",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1115",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Parasite%20%282019%29%20-%20Frame%2010.webp",
    answer: "PARASITE",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1116",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Parasite%20%282019%29%20-%20Frame%2011.webp",
    answer: "PARASITE",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1117",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Paro%20Pinaki%20Ki%20Kahani%20%282026%29%20-%20Frame%2001.webp",
    answer: "PARO PINAKI KI KAHANI",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1118",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Paro%20Pinaki%20Ki%20Kahani%20%282026%29%20-%20Frame%2002.webp",
    answer: "PARO PINAKI KI KAHANI",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1119",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Paro%20Pinaki%20Ki%20Kahani%20%282026%29%20-%20Frame%2003.webp",
    answer: "PARO PINAKI KI KAHANI",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1120",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Patriot%20%282026%29%20-%20Frame%2001.webp",
    answer: "PATRIOT",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1121",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Patriot%20%282026%29%20-%20Frame%2002.webp",
    answer: "PATRIOT",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1122",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Patriot%20%282026%29%20-%20Frame%2003.webp",
    answer: "PATRIOT",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1123",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Peddi%20%282026%29%20-%20Frame%2001.webp",
    answer: "PEDDI",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1124",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Peddi%20%282026%29%20-%20Frame%2002.webp",
    answer: "PEDDI",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1125",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Peddi%20%282026%29%20-%20Frame%2003.webp",
    answer: "PEDDI",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1126",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Phir%20Aayi%20Hasseen%20Dillruba%20%282024%29%20-%20Frame%2001.webp",
    answer: "PHIR AAYI HASSEEN DILLRUBA",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_1127",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Phir%20Aayi%20Hasseen%20Dillruba%20%282024%29%20-%20Frame%2002.webp",
    answer: "PHIR AAYI HASSEEN DILLRUBA",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_1128",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Phir%20Aayi%20Hasseen%20Dillruba%20%282024%29%20-%20Frame%2003.webp",
    answer: "PHIR AAYI HASSEEN DILLRUBA",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_1129",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pirates%20of%20the%20Caribbean%20-%20At%20World%27s%20End%20%282007%29%20-%20Frame%2001.webp",
    answer: "PIRATES OF THE CARIBBEAN - AT WORLD'S END",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_1130",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pirates%20of%20the%20Caribbean%20-%20At%20World%27s%20End%20%282007%29%20-%20Frame%2002.webp",
    answer: "PIRATES OF THE CARIBBEAN - AT WORLD'S END",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_1131",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pirates%20of%20the%20Caribbean%20-%20At%20World%27s%20End%20%282007%29%20-%20Frame%2003.webp",
    answer: "PIRATES OF THE CARIBBEAN - AT WORLD'S END",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_1132",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pirates%20of%20the%20Caribbean%20-%20At%20World%27s%20End%20%282007%29%20-%20Frame%2004.webp",
    answer: "PIRATES OF THE CARIBBEAN - AT WORLD'S END",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_1133",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pirates%20of%20the%20Caribbean%20-%20At%20World%27s%20End%20%282007%29%20-%20Frame%2005.webp",
    answer: "PIRATES OF THE CARIBBEAN - AT WORLD'S END",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_1134",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pirates%20of%20the%20Caribbean%20-%20Dead%20Man%27s%20Chest%20%282006%29%20-%20Frame%2002.webp",
    answer: "PIRATES OF THE CARIBBEAN - DEAD MAN'S CHEST",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_1135",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pirates%20of%20the%20Caribbean%20-%20Dead%20Man%27s%20Chest%20%282006%29%20-%20Frame%2004.webp",
    answer: "PIRATES OF THE CARIBBEAN - DEAD MAN'S CHEST",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_1136",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pirates%20of%20the%20Caribbean%20-%20Dead%20Men%20Tell%20No%20Tales%20%282017%29%20-%20Frame%2004.webp",
    answer: "PIRATES OF THE CARIBBEAN - DEAD MEN TELL NO TALES",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1137",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pirates%20of%20the%20Caribbean%20-%20Dead%20Men%20Tell%20No%20Tales%20%282017%29%20-%20Frame%2005.webp",
    answer: "PIRATES OF THE CARIBBEAN - DEAD MEN TELL NO TALES",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1138",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pirates%20of%20the%20Caribbean%20-%20Dead%20Men%20Tell%20No%20Tales%20%282017%29%20-%20Frame%2007.webp",
    answer: "PIRATES OF THE CARIBBEAN - DEAD MEN TELL NO TALES",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1139",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pirates%20of%20the%20Caribbean%20-%20Dead%20Men%20Tell%20No%20Tales%20%282017%29%20-%20Frame%2008.webp",
    answer: "PIRATES OF THE CARIBBEAN - DEAD MEN TELL NO TALES",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1140",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pirates%20of%20the%20Caribbean%20-%20Dead%20Men%20Tell%20No%20Tales%20%282017%29%20-%20Frame%2009.webp",
    answer: "PIRATES OF THE CARIBBEAN - DEAD MEN TELL NO TALES",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1141",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pirates%20of%20the%20Caribbean%20-%20Dead%20Men%20Tell%20No%20Tales%20%282017%29%20-%20Frame%2010.webp",
    answer: "PIRATES OF THE CARIBBEAN - DEAD MEN TELL NO TALES",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1142",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pirates%20of%20the%20Caribbean%20-%20Dead%20Men%20Tell%20No%20Tales%20%282017%29%20-%20Frame%2011.webp",
    answer: "PIRATES OF THE CARIBBEAN - DEAD MEN TELL NO TALES",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1143",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pirates%20of%20the%20Caribbean%20-%20On%20Stranger%20Tides%20%282011%29%20-%20Frame%2006.webp",
    answer: "PIRATES OF THE CARIBBEAN - ON STRANGER TIDES",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_1144",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pirates%20of%20the%20Caribbean%20-%20The%20Curse%20of%20the%20Black%20Pearl%20%282003%29%20-%20Frame%2006.webp",
    answer: "PIRATES OF THE CARIBBEAN - THE CURSE OF THE BLACK PEARL",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_1145",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pirates%20of%20the%20Caribbean%20-%20The%20Curse%20of%20the%20Black%20Pearl%20%282003%29%20-%20Frame%2007.webp",
    answer: "PIRATES OF THE CARIBBEAN - THE CURSE OF THE BLACK PEARL",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_1146",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pirates%20of%20the%20Caribbean%20-%20The%20Curse%20of%20the%20Black%20Pearl%20%282003%29%20-%20Frame%2009.webp",
    answer: "PIRATES OF THE CARIBBEAN - THE CURSE OF THE BLACK PEARL",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_1147",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pirates%20of%20the%20Caribbean%20-%20The%20Curse%20of%20the%20Black%20Pearl%20%282003%29%20-%20Frame%2010.webp",
    answer: "PIRATES OF THE CARIBBEAN - THE CURSE OF THE BLACK PEARL",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_1148",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ponniyin%20Selvan%20-%20Part%201%20%282022%29%20-%20Frame%2001.webp",
    answer: "PONNIYIN SELVAN - PART 1",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_1149",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ponniyin%20Selvan%20-%20Part%201%20%282022%29%20-%20Frame%2002.webp",
    answer: "PONNIYIN SELVAN - PART 1",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_1150",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pooja%20Meri%20Jaan%20%282026%29%20-%20Frame%2001.webp",
    answer: "POOJA MERI JAAN",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1151",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pooja%20Meri%20Jaan%20%282026%29%20-%20Frame%2002.webp",
    answer: "POOJA MERI JAAN",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1152",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pooja%20Meri%20Jaan%20%282026%29%20-%20Frame%2003.webp",
    answer: "POOJA MERI JAAN",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1153",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Por%20Thozhil%20%282023%29%20-%20Frame%2001.webp",
    answer: "POR THOZHIL",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1154",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Por%20Thozhil%20%282023%29%20-%20Frame%2002.webp",
    answer: "POR THOZHIL",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1155",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Por%20Thozhil%20%282023%29%20-%20Frame%2003.webp",
    answer: "POR THOZHIL",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1156",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Premalu%20%282024%29%20-%20Frame%2001.webp",
    answer: "PREMALU",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_1157",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Premalu%20%282024%29%20-%20Frame%2002.webp",
    answer: "PREMALU",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_1158",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Premalu%20%282024%29%20-%20Frame%2003.webp",
    answer: "PREMALU",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_1159",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Princess%20Mononoke%20%281997%29%20-%20Frame%2001.webp",
    answer: "PRINCESS MONONOKE",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_1160",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Princess%20Mononoke%20%281997%29%20-%20Frame%2002.webp",
    answer: "PRINCESS MONONOKE",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_1161",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Princess%20Mononoke%20%281997%29%20-%20Frame%2003.webp",
    answer: "PRINCESS MONONOKE",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_1162",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Princess%20Mononoke%20%281997%29%20-%20Frame%2006.webp",
    answer: "PRINCESS MONONOKE",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_1163",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Princess%20Mononoke%20%281997%29%20-%20Frame%2008.webp",
    answer: "PRINCESS MONONOKE",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_1164",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Princess%20Mononoke%20%281997%29%20-%20Frame%2010.webp",
    answer: "PRINCESS MONONOKE",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_1165",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Psycho%20%281960%29%20-%20Frame%2002.webp",
    answer: "PSYCHO",
    year: "1960",
    tag: "classic"
  },
  {
    id: "f_1166",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Psycho%20%281960%29%20-%20Frame%2005.webp",
    answer: "PSYCHO",
    year: "1960",
    tag: "classic"
  },
  {
    id: "f_1167",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Psycho%20%281960%29%20-%20Frame%2008.webp",
    answer: "PSYCHO",
    year: "1960",
    tag: "classic"
  },
  {
    id: "f_1168",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pulp%20Fiction%20%281994%29%20-%20Frame%2001.webp",
    answer: "PULP FICTION",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_1169",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pulp%20Fiction%20%281994%29%20-%20Frame%2002.webp",
    answer: "PULP FICTION",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_1170",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pulp%20Fiction%20%281994%29%20-%20Frame%2003.webp",
    answer: "PULP FICTION",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_1171",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pulp%20Fiction%20%281994%29%20-%20Frame%2011.webp",
    answer: "PULP FICTION",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_1172",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pushpa%20-%20The%20Rise%20-%20Part%201%20%282021%29%20-%20Frame%2001.webp",
    answer: "PUSHPA - THE RISE - PART 1",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1173",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pushpa%20-%20The%20Rise%20-%20Part%201%20%282021%29%20-%20Frame%2002.webp",
    answer: "PUSHPA - THE RISE - PART 1",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1174",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Pushpa%20-%20The%20Rise%20-%20Part%201%20%282021%29%20-%20Frame%2003.webp",
    answer: "PUSHPA - THE RISE - PART 1",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1175",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Quantum%20of%20Solace%20%282008%29%20-%20Frame%2001.webp",
    answer: "QUANTUM OF SOLACE",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_1176",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Quantum%20of%20Solace%20%282008%29%20-%20Frame%2002.webp",
    answer: "QUANTUM OF SOLACE",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_1177",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Quantum%20of%20Solace%20%282008%29%20-%20Frame%2003.webp",
    answer: "QUANTUM OF SOLACE",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_1178",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Quantum%20of%20Solace%20%282008%29%20-%20Frame%2004.webp",
    answer: "QUANTUM OF SOLACE",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_1179",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Quantum%20of%20Solace%20%282008%29%20-%20Frame%2005.webp",
    answer: "QUANTUM OF SOLACE",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_1180",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Quantum%20of%20Solace%20%282008%29%20-%20Frame%2006.webp",
    answer: "QUANTUM OF SOLACE",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_1181",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Quantum%20of%20Solace%20%282008%29%20-%20Frame%2007.webp",
    answer: "QUANTUM OF SOLACE",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_1182",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Quantum%20of%20Solace%20%282008%29%20-%20Frame%2008.webp",
    answer: "QUANTUM OF SOLACE",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_1183",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Quantum%20of%20Solace%20%282008%29%20-%20Frame%2009.webp",
    answer: "QUANTUM OF SOLACE",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_1184",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Quantum%20of%20Solace%20%282008%29%20-%20Frame%2010.webp",
    answer: "QUANTUM OF SOLACE",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_1185",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Quantum%20of%20Solace%20%282008%29%20-%20Frame%2011.webp",
    answer: "QUANTUM OF SOLACE",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_1186",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/RRR%20-%20Rise%20Roar%20Revolt%20%282022%29%20-%20Frame%2001.webp",
    answer: "RRR - RISE ROAR REVOLT",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_1187",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/RRR%20-%20Rise%20Roar%20Revolt%20%282022%29%20-%20Frame%2002.webp",
    answer: "RRR - RISE ROAR REVOLT",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_1188",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/RRR%20-%20Rise%20Roar%20Revolt%20%282022%29%20-%20Frame%2003.webp",
    answer: "RRR - RISE ROAR REVOLT",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_1189",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Raayan%20%282024%29%20-%20Frame%2001.webp",
    answer: "RAAYAN",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_1190",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Raayan%20%282024%29%20-%20Frame%2002.webp",
    answer: "RAAYAN",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_1191",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Raayan%20%282024%29%20-%20Frame%2003.webp",
    answer: "RAAYAN",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_1192",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Raazi%20%282018%29%20-%20Frame%2001.webp",
    answer: "RAAZI",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1193",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Raazi%20%282018%29%20-%20Frame%2002.webp",
    answer: "RAAZI",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1194",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Raazi%20%282018%29%20-%20Frame%2003.webp",
    answer: "RAAZI",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1195",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Raging%20Bull%20%281980%29%20-%20Frame%2001.webp",
    answer: "RAGING BULL",
    year: "1980",
    tag: "classic"
  },
  {
    id: "f_1196",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Raging%20Bull%20%281980%29%20-%20Frame%2002.webp",
    answer: "RAGING BULL",
    year: "1980",
    tag: "classic"
  },
  {
    id: "f_1197",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Raging%20Bull%20%281980%29%20-%20Frame%2003.webp",
    answer: "RAGING BULL",
    year: "1980",
    tag: "classic"
  },
  {
    id: "f_1198",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Raging%20Bull%20%281980%29%20-%20Frame%2004.webp",
    answer: "RAGING BULL",
    year: "1980",
    tag: "classic"
  },
  {
    id: "f_1199",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Raging%20Bull%20%281980%29%20-%20Frame%2005.webp",
    answer: "RAGING BULL",
    year: "1980",
    tag: "classic"
  },
  {
    id: "f_1200",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Raging%20Bull%20%281980%29%20-%20Frame%2006.webp",
    answer: "RAGING BULL",
    year: "1980",
    tag: "classic"
  },
  {
    id: "f_1201",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Raging%20Bull%20%281980%29%20-%20Frame%2007.webp",
    answer: "RAGING BULL",
    year: "1980",
    tag: "classic"
  },
  {
    id: "f_1202",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Raging%20Bull%20%281980%29%20-%20Frame%2008.webp",
    answer: "RAGING BULL",
    year: "1980",
    tag: "classic"
  },
  {
    id: "f_1203",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Raging%20Bull%20%281980%29%20-%20Frame%2009.webp",
    answer: "RAGING BULL",
    year: "1980",
    tag: "classic"
  },
  {
    id: "f_1204",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Raging%20Bull%20%281980%29%20-%20Frame%2010.webp",
    answer: "RAGING BULL",
    year: "1980",
    tag: "classic"
  },
  {
    id: "f_1205",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Raging%20Bull%20%281980%29%20-%20Frame%2011.webp",
    answer: "RAGING BULL",
    year: "1980",
    tag: "classic"
  },
  {
    id: "f_1206",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Raiders%20of%20the%20Lost%20Ark%20%281981%29%20-%20Frame%2002.webp",
    answer: "RAIDERS OF THE LOST ARK",
    year: "1981",
    tag: "classic"
  },
  {
    id: "f_1207",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Raiders%20of%20the%20Lost%20Ark%20%281981%29%20-%20Frame%2003.webp",
    answer: "RAIDERS OF THE LOST ARK",
    year: "1981",
    tag: "classic"
  },
  {
    id: "f_1208",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Raiders%20of%20the%20Lost%20Ark%20%281981%29%20-%20Frame%2004.webp",
    answer: "RAIDERS OF THE LOST ARK",
    year: "1981",
    tag: "classic"
  },
  {
    id: "f_1209",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Raiders%20of%20the%20Lost%20Ark%20%281981%29%20-%20Frame%2005.webp",
    answer: "RAIDERS OF THE LOST ARK",
    year: "1981",
    tag: "classic"
  },
  {
    id: "f_1210",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Raiders%20of%20the%20Lost%20Ark%20%281981%29%20-%20Frame%2008.webp",
    answer: "RAIDERS OF THE LOST ARK",
    year: "1981",
    tag: "classic"
  },
  {
    id: "f_1211",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Raiders%20of%20the%20Lost%20Ark%20%281981%29%20-%20Frame%2009.webp",
    answer: "RAIDERS OF THE LOST ARK",
    year: "1981",
    tag: "classic"
  },
  {
    id: "f_1212",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Raiders%20of%20the%20Lost%20Ark%20%281981%29%20-%20Frame%2011.webp",
    answer: "RAIDERS OF THE LOST ARK",
    year: "1981",
    tag: "classic"
  },
  {
    id: "f_1213",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ratsasan%20%282018%29%20-%20Frame%2001.webp",
    answer: "RATSASAN",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1214",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ratsasan%20%282018%29%20-%20Frame%2002.webp",
    answer: "RATSASAN",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1215",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ratsasan%20%282018%29%20-%20Frame%2003.webp",
    answer: "RATSASAN",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1216",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Rear%20Window%20%281954%29%20-%20Frame%2006.webp",
    answer: "REAR WINDOW",
    year: "1954",
    tag: "classic"
  },
  {
    id: "f_1217",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Rear%20Window%20%281954%29%20-%20Frame%2008.webp",
    answer: "REAR WINDOW",
    year: "1954",
    tag: "classic"
  },
  {
    id: "f_1218",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Rear%20Window%20%281954%29%20-%20Frame%2009.webp",
    answer: "REAR WINDOW",
    year: "1954",
    tag: "classic"
  },
  {
    id: "f_1219",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Rear%20Window%20%281954%29%20-%20Frame%2010.webp",
    answer: "REAR WINDOW",
    year: "1954",
    tag: "classic"
  },
  {
    id: "f_1220",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Rear%20Window%20%281954%29%20-%20Frame%2011.webp",
    answer: "REAR WINDOW",
    year: "1954",
    tag: "classic"
  },
  {
    id: "f_1221",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Reporting%20Live%20%282026%29%20-%20Frame%2001.webp",
    answer: "REPORTING LIVE",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1222",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Reporting%20Live%20%282026%29%20-%20Frame%2002.webp",
    answer: "REPORTING LIVE",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1223",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Reporting%20Live%20%282026%29%20-%20Frame%2003.webp",
    answer: "REPORTING LIVE",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1224",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Requiem%20for%20a%20Dream%20%282000%29%20-%20Frame%2009.webp",
    answer: "REQUIEM FOR A DREAM",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_1225",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Requiem%20for%20a%20Dream%20%282000%29%20-%20Frame%2011.webp",
    answer: "REQUIEM FOR A DREAM",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_1226",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Reservoir%20Dogs%20%281992%29%20-%20Frame%2001.webp",
    answer: "RESERVOIR DOGS",
    year: "1992",
    tag: "classic"
  },
  {
    id: "f_1227",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Reservoir%20Dogs%20%281992%29%20-%20Frame%2002.webp",
    answer: "RESERVOIR DOGS",
    year: "1992",
    tag: "classic"
  },
  {
    id: "f_1228",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Reservoir%20Dogs%20%281992%29%20-%20Frame%2003.webp",
    answer: "RESERVOIR DOGS",
    year: "1992",
    tag: "classic"
  },
  {
    id: "f_1229",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Reservoir%20Dogs%20%281992%29%20-%20Frame%2004.webp",
    answer: "RESERVOIR DOGS",
    year: "1992",
    tag: "classic"
  },
  {
    id: "f_1230",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Reservoir%20Dogs%20%281992%29%20-%20Frame%2005.webp",
    answer: "RESERVOIR DOGS",
    year: "1992",
    tag: "classic"
  },
  {
    id: "f_1231",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Reservoir%20Dogs%20%281992%29%20-%20Frame%2006.webp",
    answer: "RESERVOIR DOGS",
    year: "1992",
    tag: "classic"
  },
  {
    id: "f_1232",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Reservoir%20Dogs%20%281992%29%20-%20Frame%2007.webp",
    answer: "RESERVOIR DOGS",
    year: "1992",
    tag: "classic"
  },
  {
    id: "f_1233",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Reservoir%20Dogs%20%281992%29%20-%20Frame%2008.webp",
    answer: "RESERVOIR DOGS",
    year: "1992",
    tag: "classic"
  },
  {
    id: "f_1234",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Reservoir%20Dogs%20%281992%29%20-%20Frame%2009.webp",
    answer: "RESERVOIR DOGS",
    year: "1992",
    tag: "classic"
  },
  {
    id: "f_1235",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Reservoir%20Dogs%20%281992%29%20-%20Frame%2010.webp",
    answer: "RESERVOIR DOGS",
    year: "1992",
    tag: "classic"
  },
  {
    id: "f_1236",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Reservoir%20Dogs%20%281992%29%20-%20Frame%2011.webp",
    answer: "RESERVOIR DOGS",
    year: "1992",
    tag: "classic"
  },
  {
    id: "f_1237",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Resident%20Evil%20%282002%29%20-%20Frame%2011.webp",
    answer: "RESIDENT EVIL",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1238",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Revolver%20Rita%20%282025%29%20-%20Frame%2001.webp",
    answer: "REVOLVER RITA",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_1239",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Revolver%20Rita%20%282025%29%20-%20Frame%2002.webp",
    answer: "REVOLVER RITA",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_1240",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Revolver%20Rita%20%282025%29%20-%20Frame%2003.webp",
    answer: "REVOLVER RITA",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_1241",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Rise%20of%20the%20Planet%20of%20the%20Apes%20%282011%29%20-%20Frame%2001.webp",
    answer: "RISE OF THE PLANET OF THE APES",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_1242",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Rocky%20Aur%20Rani%20Kii%20Prem%20Kahaani%20%282023%29%20-%20Frame%2001.webp",
    answer: "ROCKY AUR RANI KII PREM KAHAANI",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1243",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Rocky%20Aur%20Rani%20Kii%20Prem%20Kahaani%20%282023%29%20-%20Frame%2002.webp",
    answer: "ROCKY AUR RANI KII PREM KAHAANI",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1244",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Rocky%20Aur%20Rani%20Kii%20Prem%20Kahaani%20%282023%29%20-%20Frame%2003.webp",
    answer: "ROCKY AUR RANI KII PREM KAHAANI",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1245",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Rogue%20One%20-%20A%20Star%20Wars%20Story%20%282016%29%20-%20Frame%2001.webp",
    answer: "ROGUE ONE - A STAR WARS STORY",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_1246",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Rogue%20One%20-%20A%20Star%20Wars%20Story%20%282016%29%20-%20Frame%2002.webp",
    answer: "ROGUE ONE - A STAR WARS STORY",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_1247",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Rogue%20One%20-%20A%20Star%20Wars%20Story%20%282016%29%20-%20Frame%2003.webp",
    answer: "ROGUE ONE - A STAR WARS STORY",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_1248",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Rogue%20One%20-%20A%20Star%20Wars%20Story%20%282016%29%20-%20Frame%2004.webp",
    answer: "ROGUE ONE - A STAR WARS STORY",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_1249",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Rogue%20One%20-%20A%20Star%20Wars%20Story%20%282016%29%20-%20Frame%2005.webp",
    answer: "ROGUE ONE - A STAR WARS STORY",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_1250",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Rogue%20One%20-%20A%20Star%20Wars%20Story%20%282016%29%20-%20Frame%2006.webp",
    answer: "ROGUE ONE - A STAR WARS STORY",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_1251",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Rogue%20One%20-%20A%20Star%20Wars%20Story%20%282016%29%20-%20Frame%2007.webp",
    answer: "ROGUE ONE - A STAR WARS STORY",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_1252",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Rogue%20One%20-%20A%20Star%20Wars%20Story%20%282016%29%20-%20Frame%2008.webp",
    answer: "ROGUE ONE - A STAR WARS STORY",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_1253",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Rogue%20One%20-%20A%20Star%20Wars%20Story%20%282016%29%20-%20Frame%2009.webp",
    answer: "ROGUE ONE - A STAR WARS STORY",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_1254",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Rogue%20One%20-%20A%20Star%20Wars%20Story%20%282016%29%20-%20Frame%2010.webp",
    answer: "ROGUE ONE - A STAR WARS STORY",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_1255",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Romanchakam%20%282026%29%20-%20Frame%2001.webp",
    answer: "ROMANCHAKAM",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1256",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Romanchakam%20%282026%29%20-%20Frame%2002.webp",
    answer: "ROMANCHAKAM",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1257",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Romanchakam%20%282026%29%20-%20Frame%2003.webp",
    answer: "ROMANCHAKAM",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1258",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Saale%20Aashiq%20%282025%29%20-%20Frame%2001.webp",
    answer: "SAALE AASHIQ",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_1259",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Saale%20Aashiq%20%282025%29%20-%20Frame%2002.webp",
    answer: "SAALE AASHIQ",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_1260",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Saale%20Aashiq%20%282025%29%20-%20Frame%2003.webp",
    answer: "SAALE AASHIQ",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_1261",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Salaar%20-%20Cease%20Fire%20Part%201%20%282023%29%20-%20Frame%2001.webp",
    answer: "SALAAR - CEASE FIRE PART 1",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1262",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Salaar%20-%20Cease%20Fire%20Part%201%20%282023%29%20-%20Frame%2002.webp",
    answer: "SALAAR - CEASE FIRE PART 1",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1263",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Salaar%20-%20Cease%20Fire%20Part%201%20%282023%29%20-%20Frame%2003.webp",
    answer: "SALAAR - CEASE FIRE PART 1",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1264",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Salute%20%282022%29%20-%20Frame%2001.webp",
    answer: "SALUTE",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_1265",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Salute%20%282022%29%20-%20Frame%2002.webp",
    answer: "SALUTE",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_1266",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Salute%20%282022%29%20-%20Frame%2003.webp",
    answer: "SALUTE",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_1267",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sam%20Bahadur%20%282023%29%20-%20Frame%2001.webp",
    answer: "SAM BAHADUR",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1268",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sam%20Bahadur%20%282023%29%20-%20Frame%2002.webp",
    answer: "SAM BAHADUR",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1269",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sam%20Bahadur%20%282023%29%20-%20Frame%2003.webp",
    answer: "SAM BAHADUR",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1270",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sanam%20Re%20%282016%29%20-%20Frame%2001.webp",
    answer: "SANAM RE",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_1271",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sanam%20Re%20%282016%29%20-%20Frame%2002.webp",
    answer: "SANAM RE",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_1272",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sanam%20Re%20%282016%29%20-%20Frame%2003.webp",
    answer: "SANAM RE",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_1273",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sapta%20Sagaradaache%20Ello%20-%20Side%20B%20%282023%29%20-%20Frame%2001.webp",
    answer: "SAPTA SAGARADAACHE ELLO - SIDE B",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1274",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sapta%20Sagaradaache%20Ello%20-%20Side%20B%20%282023%29%20-%20Frame%2002.webp",
    answer: "SAPTA SAGARADAACHE ELLO - SIDE B",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1275",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sapta%20Sagaradaache%20Ello%20-%20Side%20B%20%282023%29%20-%20Frame%2003.webp",
    answer: "SAPTA SAGARADAACHE ELLO - SIDE B",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1276",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sapta%20Sagaradaache%20Ello%20Side%20A%20%282023%29%20-%20Frame%2001.webp",
    answer: "SAPTA SAGARADAACHE ELLO SIDE A",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1277",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sapta%20Sagaradaache%20Ello%20Side%20A%20%282023%29%20-%20Frame%2002.webp",
    answer: "SAPTA SAGARADAACHE ELLO SIDE A",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1278",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sapta%20Sagaradaache%20Ello%20Side%20A%20%282023%29%20-%20Frame%2003.webp",
    answer: "SAPTA SAGARADAACHE ELLO SIDE A",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1279",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sardar%20%282022%29%20-%20Frame%2001.webp",
    answer: "SARDAR",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_1280",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sardar%20%282022%29%20-%20Frame%2002.webp",
    answer: "SARDAR",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_1281",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sardar%20%282022%29%20-%20Frame%2003.webp",
    answer: "SARDAR",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_1282",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sardar%202%20%282026%29%20-%20Frame%2001.webp",
    answer: "SARDAR 2",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1283",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sardar%202%20%282026%29%20-%20Frame%2002.webp",
    answer: "SARDAR 2",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1284",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sardar%202%20%282026%29%20-%20Frame%2003.webp",
    answer: "SARDAR 2",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1285",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Saripodhaa%20Sanivaaram%20%282024%29%20-%20Frame%2001.webp",
    answer: "SARIPODHAA SANIVAARAM",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_1286",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Saripodhaa%20Sanivaaram%20%282024%29%20-%20Frame%2002.webp",
    answer: "SARIPODHAA SANIVAARAM",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_1287",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Saripodhaa%20Sanivaaram%20%282024%29%20-%20Frame%2003.webp",
    answer: "SARIPODHAA SANIVAARAM",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_1288",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sarkar%20%282018%29%20-%20Frame%2001.webp",
    answer: "SARKAR",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1289",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sarkar%20%282018%29%20-%20Frame%2002.webp",
    answer: "SARKAR",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1290",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Saving%20Private%20Ryan%20%281998%29%20-%20Frame%2004.webp",
    answer: "SAVING PRIVATE RYAN",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_1291",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Saving%20Private%20Ryan%20%281998%29%20-%20Frame%2006.webp",
    answer: "SAVING PRIVATE RYAN",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_1292",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Saving%20Private%20Ryan%20%281998%29%20-%20Frame%2007.webp",
    answer: "SAVING PRIVATE RYAN",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_1293",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Saving%20Private%20Ryan%20%281998%29%20-%20Frame%2008.webp",
    answer: "SAVING PRIVATE RYAN",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_1294",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Saving%20Private%20Ryan%20%281998%29%20-%20Frame%2009.webp",
    answer: "SAVING PRIVATE RYAN",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_1295",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Saving%20Private%20Ryan%20%281998%29%20-%20Frame%2010.webp",
    answer: "SAVING PRIVATE RYAN",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_1296",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Saving%20Private%20Ryan%20%281998%29%20-%20Frame%2011.webp",
    answer: "SAVING PRIVATE RYAN",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_1297",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Scarface%20%281983%29%20-%20Frame%2001.webp",
    answer: "SCARFACE",
    year: "1983",
    tag: "classic"
  },
  {
    id: "f_1298",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Scarface%20%281983%29%20-%20Frame%2002.webp",
    answer: "SCARFACE",
    year: "1983",
    tag: "classic"
  },
  {
    id: "f_1299",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Scarface%20%281983%29%20-%20Frame%2006.webp",
    answer: "SCARFACE",
    year: "1983",
    tag: "classic"
  },
  {
    id: "f_1300",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Scarface%20%281983%29%20-%20Frame%2007.webp",
    answer: "SCARFACE",
    year: "1983",
    tag: "classic"
  },
  {
    id: "f_1301",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Scarface%20%281983%29%20-%20Frame%2008.webp",
    answer: "SCARFACE",
    year: "1983",
    tag: "classic"
  },
  {
    id: "f_1302",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Scarface%20%281983%29%20-%20Frame%2009.webp",
    answer: "SCARFACE",
    year: "1983",
    tag: "classic"
  },
  {
    id: "f_1303",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Scarface%20%281983%29%20-%20Frame%2010.webp",
    answer: "SCARFACE",
    year: "1983",
    tag: "classic"
  },
  {
    id: "f_1304",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Scarface%20%281983%29%20-%20Frame%2011.webp",
    answer: "SCARFACE",
    year: "1983",
    tag: "classic"
  },
  {
    id: "f_1305",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Schindler%27s%20List%20%281993%29%20-%20Frame%2001.webp",
    answer: "SCHINDLER'S LIST",
    year: "1993",
    tag: "classic"
  },
  {
    id: "f_1306",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Schindler%27s%20List%20%281993%29%20-%20Frame%2002.webp",
    answer: "SCHINDLER'S LIST",
    year: "1993",
    tag: "classic"
  },
  {
    id: "f_1307",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Schindler%27s%20List%20%281993%29%20-%20Frame%2003.webp",
    answer: "SCHINDLER'S LIST",
    year: "1993",
    tag: "classic"
  },
  {
    id: "f_1308",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Schindler%27s%20List%20%281993%29%20-%20Frame%2004.webp",
    answer: "SCHINDLER'S LIST",
    year: "1993",
    tag: "classic"
  },
  {
    id: "f_1309",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Schindler%27s%20List%20%281993%29%20-%20Frame%2005.webp",
    answer: "SCHINDLER'S LIST",
    year: "1993",
    tag: "classic"
  },
  {
    id: "f_1310",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Schindler%27s%20List%20%281993%29%20-%20Frame%2006.webp",
    answer: "SCHINDLER'S LIST",
    year: "1993",
    tag: "classic"
  },
  {
    id: "f_1311",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Schindler%27s%20List%20%281993%29%20-%20Frame%2007.webp",
    answer: "SCHINDLER'S LIST",
    year: "1993",
    tag: "classic"
  },
  {
    id: "f_1312",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Schindler%27s%20List%20%281993%29%20-%20Frame%2008.webp",
    answer: "SCHINDLER'S LIST",
    year: "1993",
    tag: "classic"
  },
  {
    id: "f_1313",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Schindler%27s%20List%20%281993%29%20-%20Frame%2009.webp",
    answer: "SCHINDLER'S LIST",
    year: "1993",
    tag: "classic"
  },
  {
    id: "f_1314",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Schindler%27s%20List%20%281993%29%20-%20Frame%2010.webp",
    answer: "SCHINDLER'S LIST",
    year: "1993",
    tag: "classic"
  },
  {
    id: "f_1315",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Schindler%27s%20List%20%281993%29%20-%20Frame%2011.webp",
    answer: "SCHINDLER'S LIST",
    year: "1993",
    tag: "classic"
  },
  {
    id: "f_1316",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Se7en%20%281995%29%20-%20Frame%2001.webp",
    answer: "SE7EN",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_1317",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Se7en%20%281995%29%20-%20Frame%2002.webp",
    answer: "SE7EN",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_1318",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Se7en%20%281995%29%20-%20Frame%2003.webp",
    answer: "SE7EN",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_1319",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Se7en%20%281995%29%20-%20Frame%2004.webp",
    answer: "SE7EN",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_1320",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Se7en%20%281995%29%20-%20Frame%2005.webp",
    answer: "SE7EN",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_1321",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Se7en%20%281995%29%20-%20Frame%2006.webp",
    answer: "SE7EN",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_1322",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Se7en%20%281995%29%20-%20Frame%2007.webp",
    answer: "SE7EN",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_1323",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Se7en%20%281995%29%20-%20Frame%2008.webp",
    answer: "SE7EN",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_1324",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Se7en%20%281995%29%20-%20Frame%2009.webp",
    answer: "SE7EN",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_1325",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Se7en%20%281995%29%20-%20Frame%2010.webp",
    answer: "SE7EN",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_1326",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Se7en%20%281995%29%20-%20Frame%2011.webp",
    answer: "SE7EN",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_1327",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Second%20Case%20of%20Seetharam%20%282026%29%20-%20Frame%2001.webp",
    answer: "SECOND CASE OF SEETHARAM",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1328",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Second%20Case%20of%20Seetharam%20%282026%29%20-%20Frame%2002.webp",
    answer: "SECOND CASE OF SEETHARAM",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1329",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Second%20Case%20of%20Seetharam%20%282026%29%20-%20Frame%2003.webp",
    answer: "SECOND CASE OF SEETHARAM",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1330",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Shaapit%20%282010%29%20-%20Frame%2001.webp",
    answer: "SHAAPIT",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_1331",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Shaapit%20%282010%29%20-%20Frame%2002.webp",
    answer: "SHAAPIT",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_1332",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Shaapit%20%282010%29%20-%20Frame%2003.webp",
    answer: "SHAAPIT",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_1333",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Shahid%20%282013%29%20-%20Frame%2001.webp",
    answer: "SHAHID",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1334",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Shahid%20%282013%29%20-%20Frame%2002.webp",
    answer: "SHAHID",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1335",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Shahid%20%282013%29%20-%20Frame%2003.webp",
    answer: "SHAHID",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1336",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Shaitaan%20%282024%29%20-%20Frame%2001.webp",
    answer: "SHAITAAN",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_1337",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Shaitaan%20%282024%29%20-%20Frame%2002.webp",
    answer: "SHAITAAN",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_1338",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Shaitaan%20%282024%29%20-%20Frame%2003.webp",
    answer: "SHAITAAN",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_1339",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Shang-Chi%20and%20the%20Legend%20of%20the%20Ten%20Rings%20%282021%29%20-%20Frame%2002.webp",
    answer: "SHANG-CHI AND THE LEGEND OF THE TEN RINGS",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1340",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Shang-Chi%20and%20the%20Legend%20of%20the%20Ten%20Rings%20%282021%29%20-%20Frame%2003.webp",
    answer: "SHANG-CHI AND THE LEGEND OF THE TEN RINGS",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1341",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Shang-Chi%20and%20the%20Legend%20of%20the%20Ten%20Rings%20%282021%29%20-%20Frame%2005.webp",
    answer: "SHANG-CHI AND THE LEGEND OF THE TEN RINGS",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1342",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Shang-Chi%20and%20the%20Legend%20of%20the%20Ten%20Rings%20%282021%29%20-%20Frame%2006.webp",
    answer: "SHANG-CHI AND THE LEGEND OF THE TEN RINGS",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1343",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Shang-Chi%20and%20the%20Legend%20of%20the%20Ten%20Rings%20%282021%29%20-%20Frame%2007.webp",
    answer: "SHANG-CHI AND THE LEGEND OF THE TEN RINGS",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1344",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Shang-Chi%20and%20the%20Legend%20of%20the%20Ten%20Rings%20%282021%29%20-%20Frame%2008.webp",
    answer: "SHANG-CHI AND THE LEGEND OF THE TEN RINGS",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1345",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Shang-Chi%20and%20the%20Legend%20of%20the%20Ten%20Rings%20%282021%29%20-%20Frame%2011.webp",
    answer: "SHANG-CHI AND THE LEGEND OF THE TEN RINGS",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1346",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Shutter%20Island%20%282010%29%20-%20Frame%2001.webp",
    answer: "SHUTTER ISLAND",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_1347",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Shutter%20Island%20%282010%29%20-%20Frame%2002.webp",
    answer: "SHUTTER ISLAND",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_1348",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Shutter%20Island%20%282010%29%20-%20Frame%2003.webp",
    answer: "SHUTTER ISLAND",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_1349",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Shutter%20Island%20%282010%29%20-%20Frame%2004.webp",
    answer: "SHUTTER ISLAND",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_1350",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Shutter%20Island%20%282010%29%20-%20Frame%2005.webp",
    answer: "SHUTTER ISLAND",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_1351",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Shutter%20Island%20%282010%29%20-%20Frame%2006.webp",
    answer: "SHUTTER ISLAND",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_1352",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Shutter%20Island%20%282010%29%20-%20Frame%2007.webp",
    answer: "SHUTTER ISLAND",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_1353",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Shutter%20Island%20%282010%29%20-%20Frame%2008.webp",
    answer: "SHUTTER ISLAND",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_1354",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Shutter%20Island%20%282010%29%20-%20Frame%2009.webp",
    answer: "SHUTTER ISLAND",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_1355",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Shutter%20Island%20%282010%29%20-%20Frame%2011.webp",
    answer: "SHUTTER ISLAND",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_1356",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Shyam%20Singha%20Roy%20%282021%29%20-%20Frame%2001.webp",
    answer: "SHYAM SINGHA ROY",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1357",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Shyam%20Singha%20Roy%20%282021%29%20-%20Frame%2002.webp",
    answer: "SHYAM SINGHA ROY",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1358",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Shyam%20Singha%20Roy%20%282021%29%20-%20Frame%2003.webp",
    answer: "SHYAM SINGHA ROY",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1359",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Simmba%20%282018%29%20-%20Frame%2001.webp",
    answer: "SIMMBA",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1360",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Simmba%20%282018%29%20-%20Frame%2002.webp",
    answer: "SIMMBA",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1361",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Simmba%20%282018%29%20-%20Frame%2003.webp",
    answer: "SIMMBA",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1362",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Singham%20%282011%29%20-%20Frame%2001.webp",
    answer: "SINGHAM",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_1363",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Singham%20%282011%29%20-%20Frame%2002.webp",
    answer: "SINGHAM",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_1364",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Singham%20%282011%29%20-%20Frame%2003.webp",
    answer: "SINGHAM",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_1365",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Singham%20Returns%20%282014%29%20-%20Frame%2001.webp",
    answer: "SINGHAM RETURNS",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1366",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Singham%20Returns%20%282014%29%20-%20Frame%2002.webp",
    answer: "SINGHAM RETURNS",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1367",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Singham%20Returns%20%282014%29%20-%20Frame%2003.webp",
    answer: "SINGHAM RETURNS",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1368",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sita%20Ramam%20%282022%29%20-%20Frame%2001.webp",
    answer: "SITA RAMAM",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_1369",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sita%20Ramam%20%282022%29%20-%20Frame%2002.webp",
    answer: "SITA RAMAM",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_1370",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sita%20Ramam%20%282022%29%20-%20Frame%2003.webp",
    answer: "SITA RAMAM",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_1371",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Skyfall%20%282012%29%20-%20Frame%2002.webp",
    answer: "SKYFALL",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1372",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Skyfall%20%282012%29%20-%20Frame%2004.webp",
    answer: "SKYFALL",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1373",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Skyfall%20%282012%29%20-%20Frame%2005.webp",
    answer: "SKYFALL",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1374",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Skyfall%20%282012%29%20-%20Frame%2006.webp",
    answer: "SKYFALL",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1375",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Skyfall%20%282012%29%20-%20Frame%2007.webp",
    answer: "SKYFALL",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1376",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Skyfall%20%282012%29%20-%20Frame%2008.webp",
    answer: "SKYFALL",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1377",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Skyfall%20%282012%29%20-%20Frame%2009.webp",
    answer: "SKYFALL",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1378",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Skyfall%20%282012%29%20-%20Frame%2010.webp",
    answer: "SKYFALL",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1379",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Skyfall%20%282012%29%20-%20Frame%2011.webp",
    answer: "SKYFALL",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1380",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Solo%20-%20A%20Star%20Wars%20Story%20%282018%29%20-%20Frame%2001.webp",
    answer: "SOLO - A STAR WARS STORY",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1381",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Solo%20-%20A%20Star%20Wars%20Story%20%282018%29%20-%20Frame%2002.webp",
    answer: "SOLO - A STAR WARS STORY",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1382",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Solo%20-%20A%20Star%20Wars%20Story%20%282018%29%20-%20Frame%2003.webp",
    answer: "SOLO - A STAR WARS STORY",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1383",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Solo%20-%20A%20Star%20Wars%20Story%20%282018%29%20-%20Frame%2004.webp",
    answer: "SOLO - A STAR WARS STORY",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1384",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Solo%20-%20A%20Star%20Wars%20Story%20%282018%29%20-%20Frame%2009.webp",
    answer: "SOLO - A STAR WARS STORY",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1385",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Solo%20-%20A%20Star%20Wars%20Story%20%282018%29%20-%20Frame%2010.webp",
    answer: "SOLO - A STAR WARS STORY",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1386",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Soohe%20Ve%20Cheere%20Waleya%20%282025%29%20-%20Frame%2001.webp",
    answer: "SOOHE VE CHEERE WALEYA",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_1387",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Soohe%20Ve%20Cheere%20Waleya%20%282025%29%20-%20Frame%2002.webp",
    answer: "SOOHE VE CHEERE WALEYA",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_1388",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Soohe%20Ve%20Cheere%20Waleya%20%282025%29%20-%20Frame%2003.webp",
    answer: "SOOHE VE CHEERE WALEYA",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_1389",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sooryavanshi%20%282021%29%20-%20Frame%2001.webp",
    answer: "SOORYAVANSHI",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1390",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sooryavanshi%20%282021%29%20-%20Frame%2002.webp",
    answer: "SOORYAVANSHI",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1391",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sooryavanshi%20%282021%29%20-%20Frame%2003.webp",
    answer: "SOORYAVANSHI",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1392",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Special%2026%20%282013%29%20-%20Frame%2001.webp",
    answer: "SPECIAL 26",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1393",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Special%2026%20%282013%29%20-%20Frame%2002.webp",
    answer: "SPECIAL 26",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1394",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Special%2026%20%282013%29%20-%20Frame%2003.webp",
    answer: "SPECIAL 26",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1395",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%20%282002%29%20-%20Frame%2001.webp",
    answer: "SPIDER-MAN",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1396",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%20%282002%29%20-%20Frame%2006.webp",
    answer: "SPIDER-MAN",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1397",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%20%282002%29%20-%20Frame%2007.webp",
    answer: "SPIDER-MAN",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1398",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%20%282002%29%20-%20Frame%2008.webp",
    answer: "SPIDER-MAN",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1399",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%20%282002%29%20-%20Frame%2009.webp",
    answer: "SPIDER-MAN",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1400",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%20%282002%29%20-%20Frame%2010.webp",
    answer: "SPIDER-MAN",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1401",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%20%282002%29%20-%20Frame%2011.webp",
    answer: "SPIDER-MAN",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1402",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%20-%20Far%20From%20Home%20%282019%29%20-%20Frame%2001.webp",
    answer: "SPIDER-MAN - FAR FROM HOME",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1403",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%20-%20Far%20From%20Home%20%282019%29%20-%20Frame%2002.webp",
    answer: "SPIDER-MAN - FAR FROM HOME",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1404",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%20-%20Far%20From%20Home%20%282019%29%20-%20Frame%2007.webp",
    answer: "SPIDER-MAN - FAR FROM HOME",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1405",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%20-%20Homecoming%20%282017%29%20-%20Frame%2006.webp",
    answer: "SPIDER-MAN - HOMECOMING",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1406",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%20-%20Homecoming%20%282017%29%20-%20Frame%2009.webp",
    answer: "SPIDER-MAN - HOMECOMING",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1407",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%20-%20Homecoming%20%282017%29%20-%20Frame%2010.webp",
    answer: "SPIDER-MAN - HOMECOMING",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1408",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%20-%20Into%20the%20Spider-Verse%20%282018%29%20-%20Frame%2001.webp",
    answer: "SPIDER-MAN - INTO THE SPIDER-VERSE",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1409",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%20-%20Into%20the%20Spider-Verse%20%282018%29%20-%20Frame%2002.webp",
    answer: "SPIDER-MAN - INTO THE SPIDER-VERSE",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1410",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%20-%20Into%20the%20Spider-Verse%20%282018%29%20-%20Frame%2003.webp",
    answer: "SPIDER-MAN - INTO THE SPIDER-VERSE",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1411",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%20-%20Into%20the%20Spider-Verse%20%282018%29%20-%20Frame%2004.webp",
    answer: "SPIDER-MAN - INTO THE SPIDER-VERSE",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1412",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%20-%20Into%20the%20Spider-Verse%20%282018%29%20-%20Frame%2005.webp",
    answer: "SPIDER-MAN - INTO THE SPIDER-VERSE",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1413",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%20-%20Into%20the%20Spider-Verse%20%282018%29%20-%20Frame%2006.webp",
    answer: "SPIDER-MAN - INTO THE SPIDER-VERSE",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1414",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%20-%20Into%20the%20Spider-Verse%20%282018%29%20-%20Frame%2007.webp",
    answer: "SPIDER-MAN - INTO THE SPIDER-VERSE",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1415",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%20-%20Into%20the%20Spider-Verse%20%282018%29%20-%20Frame%2008.webp",
    answer: "SPIDER-MAN - INTO THE SPIDER-VERSE",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1416",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%20-%20Into%20the%20Spider-Verse%20%282018%29%20-%20Frame%2009.webp",
    answer: "SPIDER-MAN - INTO THE SPIDER-VERSE",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1417",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%20-%20No%20Way%20Home%20%282021%29%20-%20Frame%2003.webp",
    answer: "SPIDER-MAN - NO WAY HOME",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1418",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%20-%20No%20Way%20Home%20%282021%29%20-%20Frame%2005.webp",
    answer: "SPIDER-MAN - NO WAY HOME",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1419",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%202%20%282004%29%20-%20Frame%2001.webp",
    answer: "SPIDER-MAN 2",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_1420",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%202%20%282004%29%20-%20Frame%2005.webp",
    answer: "SPIDER-MAN 2",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_1421",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%202%20%282004%29%20-%20Frame%2007.webp",
    answer: "SPIDER-MAN 2",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_1422",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%202%20%282004%29%20-%20Frame%2009.webp",
    answer: "SPIDER-MAN 2",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_1423",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%202%20%282004%29%20-%20Frame%2012.webp",
    answer: "SPIDER-MAN 2",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_1424",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%203%20%282007%29%20-%20Frame%2001.webp",
    answer: "SPIDER-MAN 3",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_1425",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%203%20%282007%29%20-%20Frame%2002.webp",
    answer: "SPIDER-MAN 3",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_1426",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%203%20%282007%29%20-%20Frame%2003.webp",
    answer: "SPIDER-MAN 3",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_1427",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%203%20%282007%29%20-%20Frame%2005.webp",
    answer: "SPIDER-MAN 3",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_1428",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%203%20%282007%29%20-%20Frame%2007.webp",
    answer: "SPIDER-MAN 3",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_1429",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spider-Man%203%20%282007%29%20-%20Frame%2011.webp",
    answer: "SPIDER-MAN 3",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_1430",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spirited%20Away%20%282001%29%20-%20Frame%2001.webp",
    answer: "SPIRITED AWAY",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_1431",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spirited%20Away%20%282001%29%20-%20Frame%2002.webp",
    answer: "SPIRITED AWAY",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_1432",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spirited%20Away%20%282001%29%20-%20Frame%2003.webp",
    answer: "SPIRITED AWAY",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_1433",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spirited%20Away%20%282001%29%20-%20Frame%2004.webp",
    answer: "SPIRITED AWAY",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_1434",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spirited%20Away%20%282001%29%20-%20Frame%2005.webp",
    answer: "SPIRITED AWAY",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_1435",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spirited%20Away%20%282001%29%20-%20Frame%2006.webp",
    answer: "SPIRITED AWAY",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_1436",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spirited%20Away%20%282001%29%20-%20Frame%2007.webp",
    answer: "SPIRITED AWAY",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_1437",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spirited%20Away%20%282001%29%20-%20Frame%2009.webp",
    answer: "SPIRITED AWAY",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_1438",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spirited%20Away%20%282001%29%20-%20Frame%2010.webp",
    answer: "SPIRITED AWAY",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_1439",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spyder%20%282017%29%20-%20Frame%2001.webp",
    answer: "SPYDER",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1440",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spyder%20%282017%29%20-%20Frame%2002.webp",
    answer: "SPYDER",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1441",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Spyder%20%282017%29%20-%20Frame%2003.webp",
    answer: "SPYDER",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1442",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Trek%20%282009%29%20-%20Frame%2011.webp",
    answer: "STAR TREK",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_1443",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20I%20-%20The%20Phantom%20Menace%20%281999%29%20-%20Frame%2001.webp",
    answer: "STAR WARS - EPISODE I - THE PHANTOM MENACE",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_1444",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20I%20-%20The%20Phantom%20Menace%20%281999%29%20-%20Frame%2003.webp",
    answer: "STAR WARS - EPISODE I - THE PHANTOM MENACE",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_1445",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20I%20-%20The%20Phantom%20Menace%20%281999%29%20-%20Frame%2004.webp",
    answer: "STAR WARS - EPISODE I - THE PHANTOM MENACE",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_1446",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20I%20-%20The%20Phantom%20Menace%20%281999%29%20-%20Frame%2005.webp",
    answer: "STAR WARS - EPISODE I - THE PHANTOM MENACE",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_1447",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20I%20-%20The%20Phantom%20Menace%20%281999%29%20-%20Frame%2006.webp",
    answer: "STAR WARS - EPISODE I - THE PHANTOM MENACE",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_1448",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20I%20-%20The%20Phantom%20Menace%20%281999%29%20-%20Frame%2007.webp",
    answer: "STAR WARS - EPISODE I - THE PHANTOM MENACE",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_1449",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20I%20-%20The%20Phantom%20Menace%20%281999%29%20-%20Frame%2008.webp",
    answer: "STAR WARS - EPISODE I - THE PHANTOM MENACE",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_1450",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20I%20-%20The%20Phantom%20Menace%20%281999%29%20-%20Frame%2009.webp",
    answer: "STAR WARS - EPISODE I - THE PHANTOM MENACE",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_1451",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20I%20-%20The%20Phantom%20Menace%20%281999%29%20-%20Frame%2010.webp",
    answer: "STAR WARS - EPISODE I - THE PHANTOM MENACE",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_1452",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20II%20-%20Attack%20of%20the%20Clones%20%282002%29%20-%20Frame%2001.webp",
    answer: "STAR WARS - EPISODE II - ATTACK OF THE CLONES",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1453",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20II%20-%20Attack%20of%20the%20Clones%20%282002%29%20-%20Frame%2002.webp",
    answer: "STAR WARS - EPISODE II - ATTACK OF THE CLONES",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1454",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20II%20-%20Attack%20of%20the%20Clones%20%282002%29%20-%20Frame%2003.webp",
    answer: "STAR WARS - EPISODE II - ATTACK OF THE CLONES",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1455",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20II%20-%20Attack%20of%20the%20Clones%20%282002%29%20-%20Frame%2005.webp",
    answer: "STAR WARS - EPISODE II - ATTACK OF THE CLONES",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1456",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20II%20-%20Attack%20of%20the%20Clones%20%282002%29%20-%20Frame%2006.webp",
    answer: "STAR WARS - EPISODE II - ATTACK OF THE CLONES",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1457",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20II%20-%20Attack%20of%20the%20Clones%20%282002%29%20-%20Frame%2007.webp",
    answer: "STAR WARS - EPISODE II - ATTACK OF THE CLONES",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1458",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20II%20-%20Attack%20of%20the%20Clones%20%282002%29%20-%20Frame%2008.webp",
    answer: "STAR WARS - EPISODE II - ATTACK OF THE CLONES",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1459",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20II%20-%20Attack%20of%20the%20Clones%20%282002%29%20-%20Frame%2009.webp",
    answer: "STAR WARS - EPISODE II - ATTACK OF THE CLONES",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1460",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20III%20-%20Revenge%20of%20the%20Sith%20%282005%29%20-%20Frame%2001.webp",
    answer: "STAR WARS - EPISODE III - REVENGE OF THE SITH",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_1461",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20III%20-%20Revenge%20of%20the%20Sith%20%282005%29%20-%20Frame%2002.webp",
    answer: "STAR WARS - EPISODE III - REVENGE OF THE SITH",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_1462",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20III%20-%20Revenge%20of%20the%20Sith%20%282005%29%20-%20Frame%2003.webp",
    answer: "STAR WARS - EPISODE III - REVENGE OF THE SITH",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_1463",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20III%20-%20Revenge%20of%20the%20Sith%20%282005%29%20-%20Frame%2004.webp",
    answer: "STAR WARS - EPISODE III - REVENGE OF THE SITH",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_1464",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20III%20-%20Revenge%20of%20the%20Sith%20%282005%29%20-%20Frame%2005.webp",
    answer: "STAR WARS - EPISODE III - REVENGE OF THE SITH",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_1465",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20III%20-%20Revenge%20of%20the%20Sith%20%282005%29%20-%20Frame%2006.webp",
    answer: "STAR WARS - EPISODE III - REVENGE OF THE SITH",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_1466",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20III%20-%20Revenge%20of%20the%20Sith%20%282005%29%20-%20Frame%2007.webp",
    answer: "STAR WARS - EPISODE III - REVENGE OF THE SITH",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_1467",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20III%20-%20Revenge%20of%20the%20Sith%20%282005%29%20-%20Frame%2008.webp",
    answer: "STAR WARS - EPISODE III - REVENGE OF THE SITH",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_1468",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20III%20-%20Revenge%20of%20the%20Sith%20%282005%29%20-%20Frame%2009.webp",
    answer: "STAR WARS - EPISODE III - REVENGE OF THE SITH",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_1469",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20III%20-%20Revenge%20of%20the%20Sith%20%282005%29%20-%20Frame%2010.webp",
    answer: "STAR WARS - EPISODE III - REVENGE OF THE SITH",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_1470",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20IV%20-%20A%20New%20Hope%20%281977%29%20-%20Frame%2008.webp",
    answer: "STAR WARS - EPISODE IV - A NEW HOPE",
    year: "1977",
    tag: "classic"
  },
  {
    id: "f_1471",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20IV%20-%20A%20New%20Hope%20%281977%29%20-%20Frame%2010.webp",
    answer: "STAR WARS - EPISODE IV - A NEW HOPE",
    year: "1977",
    tag: "classic"
  },
  {
    id: "f_1472",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20IV%20-%20A%20New%20Hope%20%281977%29%20-%20Frame%2011.webp",
    answer: "STAR WARS - EPISODE IV - A NEW HOPE",
    year: "1977",
    tag: "classic"
  },
  {
    id: "f_1473",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20IV%20-%20A%20New%20Hope%20%281977%29%20-%20Frame%2012.webp",
    answer: "STAR WARS - EPISODE IV - A NEW HOPE",
    year: "1977",
    tag: "classic"
  },
  {
    id: "f_1474",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20IX%20-%20The%20Rise%20of%20Skywalker%20%282019%29%20-%20Frame%2001.webp",
    answer: "STAR WARS - EPISODE IX - THE RISE OF SKYWALKER",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1475",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20IX%20-%20The%20Rise%20of%20Skywalker%20%282019%29%20-%20Frame%2002.webp",
    answer: "STAR WARS - EPISODE IX - THE RISE OF SKYWALKER",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1476",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20IX%20-%20The%20Rise%20of%20Skywalker%20%282019%29%20-%20Frame%2004.webp",
    answer: "STAR WARS - EPISODE IX - THE RISE OF SKYWALKER",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1477",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20IX%20-%20The%20Rise%20of%20Skywalker%20%282019%29%20-%20Frame%2006.webp",
    answer: "STAR WARS - EPISODE IX - THE RISE OF SKYWALKER",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1478",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20IX%20-%20The%20Rise%20of%20Skywalker%20%282019%29%20-%20Frame%2011.webp",
    answer: "STAR WARS - EPISODE IX - THE RISE OF SKYWALKER",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1479",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20V%20-%20The%20Empire%20Strikes%20Back%20%281980%29%20-%20Frame%2003.webp",
    answer: "STAR WARS - EPISODE V - THE EMPIRE STRIKES BACK",
    year: "1980",
    tag: "classic"
  },
  {
    id: "f_1480",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20V%20-%20The%20Empire%20Strikes%20Back%20%281980%29%20-%20Frame%2011.webp",
    answer: "STAR WARS - EPISODE V - THE EMPIRE STRIKES BACK",
    year: "1980",
    tag: "classic"
  },
  {
    id: "f_1481",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20VI%20-%20Return%20of%20the%20Jedi%20%281983%29%20-%20Frame%2001.webp",
    answer: "STAR WARS - EPISODE VI - RETURN OF THE JEDI",
    year: "1983",
    tag: "classic"
  },
  {
    id: "f_1482",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20VI%20-%20Return%20of%20the%20Jedi%20%281983%29%20-%20Frame%2002.webp",
    answer: "STAR WARS - EPISODE VI - RETURN OF THE JEDI",
    year: "1983",
    tag: "classic"
  },
  {
    id: "f_1483",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20VI%20-%20Return%20of%20the%20Jedi%20%281983%29%20-%20Frame%2003.webp",
    answer: "STAR WARS - EPISODE VI - RETURN OF THE JEDI",
    year: "1983",
    tag: "classic"
  },
  {
    id: "f_1484",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20VI%20-%20Return%20of%20the%20Jedi%20%281983%29%20-%20Frame%2004.webp",
    answer: "STAR WARS - EPISODE VI - RETURN OF THE JEDI",
    year: "1983",
    tag: "classic"
  },
  {
    id: "f_1485",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20VI%20-%20Return%20of%20the%20Jedi%20%281983%29%20-%20Frame%2006.webp",
    answer: "STAR WARS - EPISODE VI - RETURN OF THE JEDI",
    year: "1983",
    tag: "classic"
  },
  {
    id: "f_1486",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20VI%20-%20Return%20of%20the%20Jedi%20%281983%29%20-%20Frame%2007.webp",
    answer: "STAR WARS - EPISODE VI - RETURN OF THE JEDI",
    year: "1983",
    tag: "classic"
  },
  {
    id: "f_1487",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20VI%20-%20Return%20of%20the%20Jedi%20%281983%29%20-%20Frame%2008.webp",
    answer: "STAR WARS - EPISODE VI - RETURN OF THE JEDI",
    year: "1983",
    tag: "classic"
  },
  {
    id: "f_1488",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20VI%20-%20Return%20of%20the%20Jedi%20%281983%29%20-%20Frame%2011.webp",
    answer: "STAR WARS - EPISODE VI - RETURN OF THE JEDI",
    year: "1983",
    tag: "classic"
  },
  {
    id: "f_1489",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20VII%20-%20The%20Force%20Awakens%20%282015%29%20-%20Frame%2001.webp",
    answer: "STAR WARS - EPISODE VII - THE FORCE AWAKENS",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1490",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20VII%20-%20The%20Force%20Awakens%20%282015%29%20-%20Frame%2002.webp",
    answer: "STAR WARS - EPISODE VII - THE FORCE AWAKENS",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1491",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20VII%20-%20The%20Force%20Awakens%20%282015%29%20-%20Frame%2003.webp",
    answer: "STAR WARS - EPISODE VII - THE FORCE AWAKENS",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1492",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20VII%20-%20The%20Force%20Awakens%20%282015%29%20-%20Frame%2004.webp",
    answer: "STAR WARS - EPISODE VII - THE FORCE AWAKENS",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1493",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20VII%20-%20The%20Force%20Awakens%20%282015%29%20-%20Frame%2005.webp",
    answer: "STAR WARS - EPISODE VII - THE FORCE AWAKENS",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1494",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20VII%20-%20The%20Force%20Awakens%20%282015%29%20-%20Frame%2006.webp",
    answer: "STAR WARS - EPISODE VII - THE FORCE AWAKENS",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1495",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20VII%20-%20The%20Force%20Awakens%20%282015%29%20-%20Frame%2007.webp",
    answer: "STAR WARS - EPISODE VII - THE FORCE AWAKENS",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1496",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20VII%20-%20The%20Force%20Awakens%20%282015%29%20-%20Frame%2008.webp",
    answer: "STAR WARS - EPISODE VII - THE FORCE AWAKENS",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1497",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20VII%20-%20The%20Force%20Awakens%20%282015%29%20-%20Frame%2010.webp",
    answer: "STAR WARS - EPISODE VII - THE FORCE AWAKENS",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1498",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20VIII%20-%20The%20Last%20Jedi%20%282017%29%20-%20Frame%2001.webp",
    answer: "STAR WARS - EPISODE VIII - THE LAST JEDI",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1499",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20VIII%20-%20The%20Last%20Jedi%20%282017%29%20-%20Frame%2002.webp",
    answer: "STAR WARS - EPISODE VIII - THE LAST JEDI",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1500",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20VIII%20-%20The%20Last%20Jedi%20%282017%29%20-%20Frame%2003.webp",
    answer: "STAR WARS - EPISODE VIII - THE LAST JEDI",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1501",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20VIII%20-%20The%20Last%20Jedi%20%282017%29%20-%20Frame%2004.webp",
    answer: "STAR WARS - EPISODE VIII - THE LAST JEDI",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1502",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20VIII%20-%20The%20Last%20Jedi%20%282017%29%20-%20Frame%2005.webp",
    answer: "STAR WARS - EPISODE VIII - THE LAST JEDI",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1503",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20VIII%20-%20The%20Last%20Jedi%20%282017%29%20-%20Frame%2006.webp",
    answer: "STAR WARS - EPISODE VIII - THE LAST JEDI",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1504",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20VIII%20-%20The%20Last%20Jedi%20%282017%29%20-%20Frame%2007.webp",
    answer: "STAR WARS - EPISODE VIII - THE LAST JEDI",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1505",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20VIII%20-%20The%20Last%20Jedi%20%282017%29%20-%20Frame%2008.webp",
    answer: "STAR WARS - EPISODE VIII - THE LAST JEDI",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1506",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20VIII%20-%20The%20Last%20Jedi%20%282017%29%20-%20Frame%2009.webp",
    answer: "STAR WARS - EPISODE VIII - THE LAST JEDI",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1507",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20VIII%20-%20The%20Last%20Jedi%20%282017%29%20-%20Frame%2010.webp",
    answer: "STAR WARS - EPISODE VIII - THE LAST JEDI",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1508",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20Episode%20VIII%20-%20The%20Last%20Jedi%20%282017%29%20-%20Frame%2011.webp",
    answer: "STAR WARS - EPISODE VIII - THE LAST JEDI",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1509",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Star%20Wars%20-%20The%20Empire%20Strikes%20Back%20%281980%29%20-%20Frame%2011.webp",
    answer: "STAR WARS - THE EMPIRE STRIKES BACK",
    year: "1980",
    tag: "classic"
  },
  {
    id: "f_1510",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Stree%20%282018%29%20-%20Frame%2001.webp",
    answer: "STREE",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1511",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Stree%20%282018%29%20-%20Frame%2002.webp",
    answer: "STREE",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1512",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Stree%20%282018%29%20-%20Frame%2003.webp",
    answer: "STREE",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_1513",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Stree%202%20-%20Sarkate%20Ka%20Aatank%20%282024%29%20-%20Frame%2001.webp",
    answer: "STREE 2 - SARKATE KA AATANK",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_1514",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Stree%202%20-%20Sarkate%20Ka%20Aatank%20%282024%29%20-%20Frame%2002.webp",
    answer: "STREE 2 - SARKATE KA AATANK",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_1515",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Stree%202%20-%20Sarkate%20Ka%20Aatank%20%282024%29%20-%20Frame%2003.webp",
    answer: "STREE 2 - SARKATE KA AATANK",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_1516",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sunset%20Boulevard%20%281950%29%20-%20Frame%2001.webp",
    answer: "SUNSET BOULEVARD",
    year: "1950",
    tag: "classic"
  },
  {
    id: "f_1517",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sunset%20Boulevard%20%281950%29%20-%20Frame%2002.webp",
    answer: "SUNSET BOULEVARD",
    year: "1950",
    tag: "classic"
  },
  {
    id: "f_1518",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sunset%20Boulevard%20%281950%29%20-%20Frame%2004.webp",
    answer: "SUNSET BOULEVARD",
    year: "1950",
    tag: "classic"
  },
  {
    id: "f_1519",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sunset%20Boulevard%20%281950%29%20-%20Frame%2005.webp",
    answer: "SUNSET BOULEVARD",
    year: "1950",
    tag: "classic"
  },
  {
    id: "f_1520",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sunset%20Boulevard%20%281950%29%20-%20Frame%2006.webp",
    answer: "SUNSET BOULEVARD",
    year: "1950",
    tag: "classic"
  },
  {
    id: "f_1521",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sunset%20Boulevard%20%281950%29%20-%20Frame%2007.webp",
    answer: "SUNSET BOULEVARD",
    year: "1950",
    tag: "classic"
  },
  {
    id: "f_1522",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sunset%20Boulevard%20%281950%29%20-%20Frame%2008.webp",
    answer: "SUNSET BOULEVARD",
    year: "1950",
    tag: "classic"
  },
  {
    id: "f_1523",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sunset%20Boulevard%20%281950%29%20-%20Frame%2009.webp",
    answer: "SUNSET BOULEVARD",
    year: "1950",
    tag: "classic"
  },
  {
    id: "f_1524",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sunset%20Boulevard%20%281950%29%20-%20Frame%2010.webp",
    answer: "SUNSET BOULEVARD",
    year: "1950",
    tag: "classic"
  },
  {
    id: "f_1525",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Sunset%20Boulevard%20%281950%29%20-%20Frame%2011.webp",
    answer: "SUNSET BOULEVARD",
    year: "1950",
    tag: "classic"
  },
  {
    id: "f_1526",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Super%20Khiladi%204%20%282017%29%20-%20Frame%2001.webp",
    answer: "SUPER KHILADI 4",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1527",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Super%20Khiladi%204%20%282017%29%20-%20Frame%2002.webp",
    answer: "SUPER KHILADI 4",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1528",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Super%20Khiladi%204%20%282017%29%20-%20Frame%2003.webp",
    answer: "SUPER KHILADI 4",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1529",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Talaash%20%282012%29%20-%20Frame%2001.webp",
    answer: "TALAASH",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1530",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Talaash%20%282012%29%20-%20Frame%2002.webp",
    answer: "TALAASH",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1531",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Talaash%20%282012%29%20-%20Frame%2003.webp",
    answer: "TALAASH",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1532",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Talvar%20%282015%29%20-%20Frame%2001.webp",
    answer: "TALVAR",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1533",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Talvar%20%282015%29%20-%20Frame%2002.webp",
    answer: "TALVAR",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1534",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Talvar%20%282015%29%20-%20Frame%2003.webp",
    answer: "TALVAR",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1535",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Taxi%20Driver%20%281976%29%20-%20Frame%2007.webp",
    answer: "TAXI DRIVER",
    year: "1976",
    tag: "classic"
  },
  {
    id: "f_1536",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Taxi%20Driver%20%281976%29%20-%20Frame%2008.webp",
    answer: "TAXI DRIVER",
    year: "1976",
    tag: "classic"
  },
  {
    id: "f_1537",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Tera%20Intezaar%20%282017%29%20-%20Frame%2001.webp",
    answer: "TERA INTEZAAR",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1538",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Tera%20Intezaar%20%282017%29%20-%20Frame%2002.webp",
    answer: "TERA INTEZAAR",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1539",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Tera%20Intezaar%20%282017%29%20-%20Frame%2003.webp",
    answer: "TERA INTEZAAR",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1540",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%20-%20Dark%20Fate%20%282019%29%20-%20Frame%2001.webp",
    answer: "TERMINATOR - DARK FATE",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1541",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%20-%20Dark%20Fate%20%282019%29%20-%20Frame%2002.webp",
    answer: "TERMINATOR - DARK FATE",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1542",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%20-%20Dark%20Fate%20%282019%29%20-%20Frame%2003.webp",
    answer: "TERMINATOR - DARK FATE",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1543",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%20-%20Dark%20Fate%20%282019%29%20-%20Frame%2004.webp",
    answer: "TERMINATOR - DARK FATE",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1544",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%20-%20Dark%20Fate%20%282019%29%20-%20Frame%2005.webp",
    answer: "TERMINATOR - DARK FATE",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1545",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%20-%20Dark%20Fate%20%282019%29%20-%20Frame%2006.webp",
    answer: "TERMINATOR - DARK FATE",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1546",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%20-%20Dark%20Fate%20%282019%29%20-%20Frame%2007.webp",
    answer: "TERMINATOR - DARK FATE",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1547",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%20-%20Dark%20Fate%20%282019%29%20-%20Frame%2008.webp",
    answer: "TERMINATOR - DARK FATE",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1548",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%20-%20Dark%20Fate%20%282019%29%20-%20Frame%2009.webp",
    answer: "TERMINATOR - DARK FATE",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1549",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%20-%20Dark%20Fate%20%282019%29%20-%20Frame%2010.webp",
    answer: "TERMINATOR - DARK FATE",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1550",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%20-%20Dark%20Fate%20%282019%29%20-%20Frame%2011.webp",
    answer: "TERMINATOR - DARK FATE",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_1551",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%202%20-%20Judgment%20Day%20%281991%29%20-%20Frame%2002.webp",
    answer: "TERMINATOR 2 - JUDGMENT DAY",
    year: "1991",
    tag: "classic"
  },
  {
    id: "f_1552",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%202%20-%20Judgment%20Day%20%281991%29%20-%20Frame%2004.webp",
    answer: "TERMINATOR 2 - JUDGMENT DAY",
    year: "1991",
    tag: "classic"
  },
  {
    id: "f_1553",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%202%20-%20Judgment%20Day%20%281991%29%20-%20Frame%2011.webp",
    answer: "TERMINATOR 2 - JUDGMENT DAY",
    year: "1991",
    tag: "classic"
  },
  {
    id: "f_1554",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%203%20-%20Rise%20of%20the%20Machines%20%282003%29%20-%20Frame%2007.webp",
    answer: "TERMINATOR 3 - RISE OF THE MACHINES",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_1555",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%203%20-%20Rise%20of%20the%20Machines%20%282003%29%20-%20Frame%2008.webp",
    answer: "TERMINATOR 3 - RISE OF THE MACHINES",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_1556",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%20Genisys%20%282015%29%20-%20Frame%2004.webp",
    answer: "TERMINATOR GENISYS",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1557",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%20Genisys%20%282015%29%20-%20Frame%2005.webp",
    answer: "TERMINATOR GENISYS",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1558",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%20Genisys%20%282015%29%20-%20Frame%2006.webp",
    answer: "TERMINATOR GENISYS",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1559",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%20Genisys%20%282015%29%20-%20Frame%2008.webp",
    answer: "TERMINATOR GENISYS",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1560",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%20Genisys%20%282015%29%20-%20Frame%2009.webp",
    answer: "TERMINATOR GENISYS",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1561",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%20Salvation%20%282009%29%20-%20Frame%2001.webp",
    answer: "TERMINATOR SALVATION",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_1562",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%20Salvation%20%282009%29%20-%20Frame%2002.webp",
    answer: "TERMINATOR SALVATION",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_1563",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%20Salvation%20%282009%29%20-%20Frame%2003.webp",
    answer: "TERMINATOR SALVATION",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_1564",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%20Salvation%20%282009%29%20-%20Frame%2004.webp",
    answer: "TERMINATOR SALVATION",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_1565",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%20Salvation%20%282009%29%20-%20Frame%2005.webp",
    answer: "TERMINATOR SALVATION",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_1566",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%20Salvation%20%282009%29%20-%20Frame%2006.webp",
    answer: "TERMINATOR SALVATION",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_1567",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%20Salvation%20%282009%29%20-%20Frame%2007.webp",
    answer: "TERMINATOR SALVATION",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_1568",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%20Salvation%20%282009%29%20-%20Frame%2008.webp",
    answer: "TERMINATOR SALVATION",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_1569",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%20Salvation%20%282009%29%20-%20Frame%2009.webp",
    answer: "TERMINATOR SALVATION",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_1570",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Terminator%20Salvation%20%282009%29%20-%20Frame%2010.webp",
    answer: "TERMINATOR SALVATION",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_1571",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Amazing%20Spider-Man%20%282012%29%20-%20Frame%2002.webp",
    answer: "THE AMAZING SPIDER-MAN",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1572",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Amazing%20Spider-Man%20%282012%29%20-%20Frame%2003.webp",
    answer: "THE AMAZING SPIDER-MAN",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1573",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Amazing%20Spider-Man%20%282012%29%20-%20Frame%2004.webp",
    answer: "THE AMAZING SPIDER-MAN",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1574",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Amazing%20Spider-Man%20%282012%29%20-%20Frame%2010.webp",
    answer: "THE AMAZING SPIDER-MAN",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1575",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Amazing%20Spider-Man%20%282012%29%20-%20Frame%2011.webp",
    answer: "THE AMAZING SPIDER-MAN",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1576",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Amazing%20Spider-Man%202%20%282014%29%20-%20Frame%2002.webp",
    answer: "THE AMAZING SPIDER-MAN 2",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1577",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Amazing%20Spider-Man%202%20%282014%29%20-%20Frame%2003.webp",
    answer: "THE AMAZING SPIDER-MAN 2",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1578",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Amazing%20Spider-Man%202%20%282014%29%20-%20Frame%2005.webp",
    answer: "THE AMAZING SPIDER-MAN 2",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1579",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Amazing%20Spider-Man%202%20%282014%29%20-%20Frame%2006.webp",
    answer: "THE AMAZING SPIDER-MAN 2",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1580",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Amazing%20Spider-Man%202%20%282014%29%20-%20Frame%2008.webp",
    answer: "THE AMAZING SPIDER-MAN 2",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1581",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Amazing%20Spider-Man%202%20%282014%29%20-%20Frame%2011.webp",
    answer: "THE AMAZING SPIDER-MAN 2",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1582",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Avengers%20%282012%29%20-%20Frame%2001.webp",
    answer: "THE AVENGERS",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1583",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Avengers%20%282012%29%20-%20Frame%2002.webp",
    answer: "THE AVENGERS",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1584",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Avengers%20%282012%29%20-%20Frame%2003.webp",
    answer: "THE AVENGERS",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1585",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Avengers%20%282012%29%20-%20Frame%2004.webp",
    answer: "THE AVENGERS",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1586",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Avengers%20%282012%29%20-%20Frame%2005.webp",
    answer: "THE AVENGERS",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1587",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Avengers%20%282012%29%20-%20Frame%2009.webp",
    answer: "THE AVENGERS",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1588",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Avengers%20%282012%29%20-%20Frame%2011.webp",
    answer: "THE AVENGERS",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1589",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Big%20Lebowski%20%281998%29%20-%20Frame%2001.webp",
    answer: "THE BIG LEBOWSKI",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_1590",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Big%20Lebowski%20%281998%29%20-%20Frame%2002.webp",
    answer: "THE BIG LEBOWSKI",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_1591",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Big%20Lebowski%20%281998%29%20-%20Frame%2003.webp",
    answer: "THE BIG LEBOWSKI",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_1592",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Big%20Lebowski%20%281998%29%20-%20Frame%2005.webp",
    answer: "THE BIG LEBOWSKI",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_1593",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Big%20Lebowski%20%281998%29%20-%20Frame%2006.webp",
    answer: "THE BIG LEBOWSKI",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_1594",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Big%20Lebowski%20%281998%29%20-%20Frame%2008.webp",
    answer: "THE BIG LEBOWSKI",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_1595",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Big%20Lebowski%20%281998%29%20-%20Frame%2009.webp",
    answer: "THE BIG LEBOWSKI",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_1596",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Big%20Lebowski%20%281998%29%20-%20Frame%2010.webp",
    answer: "THE BIG LEBOWSKI",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_1597",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Big%20Lebowski%20%281998%29%20-%20Frame%2011.webp",
    answer: "THE BIG LEBOWSKI",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_1598",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Conjuring%20%282013%29%20-%20Frame%2011.webp",
    answer: "THE CONJURING",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1599",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Dark%20Knight%20%282008%29%20-%20Frame%2002.webp",
    answer: "THE DARK KNIGHT",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_1600",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Dark%20Knight%20%282008%29%20-%20Frame%2004.webp",
    answer: "THE DARK KNIGHT",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_1601",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Dark%20Knight%20%282008%29%20-%20Frame%2005.webp",
    answer: "THE DARK KNIGHT",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_1602",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Dark%20Knight%20%282008%29%20-%20Frame%2006.webp",
    answer: "THE DARK KNIGHT",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_1603",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Dark%20Knight%20%282008%29%20-%20Frame%2007.webp",
    answer: "THE DARK KNIGHT",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_1604",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Dark%20Knight%20%282008%29%20-%20Frame%2009.webp",
    answer: "THE DARK KNIGHT",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_1605",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Dark%20Knight%20%282008%29%20-%20Frame%2010.webp",
    answer: "THE DARK KNIGHT",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_1606",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Dark%20Knight%20Rises%20%282012%29%20-%20Frame%2001.webp",
    answer: "THE DARK KNIGHT RISES",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1607",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Dark%20Knight%20Rises%20%282012%29%20-%20Frame%2003.webp",
    answer: "THE DARK KNIGHT RISES",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1608",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Dark%20Knight%20Rises%20%282012%29%20-%20Frame%2004.webp",
    answer: "THE DARK KNIGHT RISES",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1609",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Dark%20Knight%20Rises%20%282012%29%20-%20Frame%2005.webp",
    answer: "THE DARK KNIGHT RISES",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1610",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Dark%20Knight%20Rises%20%282012%29%20-%20Frame%2007.webp",
    answer: "THE DARK KNIGHT RISES",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1611",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Departed%20%282006%29%20-%20Frame%2011.webp",
    answer: "THE DEPARTED",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_1612",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Devil%20%282025%29%20-%20Frame%2001.webp",
    answer: "THE DEVIL",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_1613",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Devil%20%282025%29%20-%20Frame%2002.webp",
    answer: "THE DEVIL",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_1614",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Devil%20%282025%29%20-%20Frame%2003.webp",
    answer: "THE DEVIL",
    year: "2025",
    tag: "modern"
  },
  {
    id: "f_1615",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Fast%20and%20the%20Furious%20%282001%29%20-%20Frame%2001.webp",
    answer: "THE FAST AND THE FURIOUS",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_1616",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Fast%20and%20the%20Furious%20%282001%29%20-%20Frame%2002.webp",
    answer: "THE FAST AND THE FURIOUS",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_1617",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Fast%20and%20the%20Furious%20%282001%29%20-%20Frame%2004.webp",
    answer: "THE FAST AND THE FURIOUS",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_1618",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Fast%20and%20the%20Furious%20%282001%29%20-%20Frame%2005.webp",
    answer: "THE FAST AND THE FURIOUS",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_1619",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Fast%20and%20the%20Furious%20%282001%29%20-%20Frame%2006.webp",
    answer: "THE FAST AND THE FURIOUS",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_1620",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Fast%20and%20the%20Furious%20%282001%29%20-%20Frame%2007.webp",
    answer: "THE FAST AND THE FURIOUS",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_1621",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Fast%20and%20the%20Furious%20%282001%29%20-%20Frame%2008.webp",
    answer: "THE FAST AND THE FURIOUS",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_1622",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Fast%20and%20the%20Furious%20%282001%29%20-%20Frame%2009.webp",
    answer: "THE FAST AND THE FURIOUS",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_1623",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Fast%20and%20the%20Furious%20%282001%29%20-%20Frame%2010.webp",
    answer: "THE FAST AND THE FURIOUS",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_1624",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Fast%20and%20the%20Furious%20%282001%29%20-%20Frame%2011.webp",
    answer: "THE FAST AND THE FURIOUS",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_1625",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Fast%20and%20the%20Furious%20-%20Tokyo%20Drift%20%282006%29%20-%20Frame%2001.webp",
    answer: "THE FAST AND THE FURIOUS - TOKYO DRIFT",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_1626",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Fast%20and%20the%20Furious%20-%20Tokyo%20Drift%20%282006%29%20-%20Frame%2002.webp",
    answer: "THE FAST AND THE FURIOUS - TOKYO DRIFT",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_1627",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Fast%20and%20the%20Furious%20-%20Tokyo%20Drift%20%282006%29%20-%20Frame%2003.webp",
    answer: "THE FAST AND THE FURIOUS - TOKYO DRIFT",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_1628",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Fast%20and%20the%20Furious%20-%20Tokyo%20Drift%20%282006%29%20-%20Frame%2004.webp",
    answer: "THE FAST AND THE FURIOUS - TOKYO DRIFT",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_1629",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Fast%20and%20the%20Furious%20-%20Tokyo%20Drift%20%282006%29%20-%20Frame%2005.webp",
    answer: "THE FAST AND THE FURIOUS - TOKYO DRIFT",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_1630",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Fast%20and%20the%20Furious%20-%20Tokyo%20Drift%20%282006%29%20-%20Frame%2006.webp",
    answer: "THE FAST AND THE FURIOUS - TOKYO DRIFT",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_1631",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Fast%20and%20the%20Furious%20-%20Tokyo%20Drift%20%282006%29%20-%20Frame%2007.webp",
    answer: "THE FAST AND THE FURIOUS - TOKYO DRIFT",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_1632",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Fast%20and%20the%20Furious%20-%20Tokyo%20Drift%20%282006%29%20-%20Frame%2008.webp",
    answer: "THE FAST AND THE FURIOUS - TOKYO DRIFT",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_1633",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Fast%20and%20the%20Furious%20-%20Tokyo%20Drift%20%282006%29%20-%20Frame%2010.webp",
    answer: "THE FAST AND THE FURIOUS - TOKYO DRIFT",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_1634",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Godfather%20%281972%29%20-%20Frame%2001.webp",
    answer: "THE GODFATHER",
    year: "1972",
    tag: "classic"
  },
  {
    id: "f_1635",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Godfather%20%281972%29%20-%20Frame%2002.webp",
    answer: "THE GODFATHER",
    year: "1972",
    tag: "classic"
  },
  {
    id: "f_1636",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Godfather%20%281972%29%20-%20Frame%2007.webp",
    answer: "THE GODFATHER",
    year: "1972",
    tag: "classic"
  },
  {
    id: "f_1637",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Godfather%20%281972%29%20-%20Frame%2009.webp",
    answer: "THE GODFATHER",
    year: "1972",
    tag: "classic"
  },
  {
    id: "f_1638",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Godfather%20%281972%29%20-%20Frame%2010.webp",
    answer: "THE GODFATHER",
    year: "1972",
    tag: "classic"
  },
  {
    id: "f_1639",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Godfather%20%281972%29%20-%20Frame%2011.webp",
    answer: "THE GODFATHER",
    year: "1972",
    tag: "classic"
  },
  {
    id: "f_1640",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Godfather%20%281972%29%20-%20Frame%2012.webp",
    answer: "THE GODFATHER",
    year: "1972",
    tag: "classic"
  },
  {
    id: "f_1641",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Godfather%20Part%20II%20%281974%29%20-%20Frame%2010.webp",
    answer: "THE GODFATHER PART II",
    year: "1974",
    tag: "classic"
  },
  {
    id: "f_1642",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Godfather%20Part%20II%20%281974%29%20-%20Frame%2012.webp",
    answer: "THE GODFATHER PART II",
    year: "1974",
    tag: "classic"
  },
  {
    id: "f_1643",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Godfather%20Part%20III%20%281990%29%20-%20Frame%2006.webp",
    answer: "THE GODFATHER PART III",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_1644",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Godfather%20Part%20III%20%281990%29%20-%20Frame%2007.webp",
    answer: "THE GODFATHER PART III",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_1645",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Godfather%20Part%20III%20%281990%29%20-%20Frame%2008.webp",
    answer: "THE GODFATHER PART III",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_1646",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Godfather%20Part%20III%20%281990%29%20-%20Frame%2009.webp",
    answer: "THE GODFATHER PART III",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_1647",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Godfather%20Part%20III%20%281990%29%20-%20Frame%2010.webp",
    answer: "THE GODFATHER PART III",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_1648",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Good%2C%20the%20Bad%20and%20the%20Ugly%20%281966%29%20-%20Frame%2001.webp",
    answer: "THE GOOD, THE BAD AND THE UGLY",
    year: "1966",
    tag: "classic"
  },
  {
    id: "f_1649",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Good%2C%20the%20Bad%20and%20the%20Ugly%20%281966%29%20-%20Frame%2002.webp",
    answer: "THE GOOD, THE BAD AND THE UGLY",
    year: "1966",
    tag: "classic"
  },
  {
    id: "f_1650",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Good%2C%20the%20Bad%20and%20the%20Ugly%20%281966%29%20-%20Frame%2003.webp",
    answer: "THE GOOD, THE BAD AND THE UGLY",
    year: "1966",
    tag: "classic"
  },
  {
    id: "f_1651",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Good%2C%20the%20Bad%20and%20the%20Ugly%20%281966%29%20-%20Frame%2005.webp",
    answer: "THE GOOD, THE BAD AND THE UGLY",
    year: "1966",
    tag: "classic"
  },
  {
    id: "f_1652",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Good%2C%20the%20Bad%20and%20the%20Ugly%20%281966%29%20-%20Frame%2006.webp",
    answer: "THE GOOD, THE BAD AND THE UGLY",
    year: "1966",
    tag: "classic"
  },
  {
    id: "f_1653",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Good%2C%20the%20Bad%20and%20the%20Ugly%20%281966%29%20-%20Frame%2007.webp",
    answer: "THE GOOD, THE BAD AND THE UGLY",
    year: "1966",
    tag: "classic"
  },
  {
    id: "f_1654",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Good%2C%20the%20Bad%20and%20the%20Ugly%20%281966%29%20-%20Frame%2008.webp",
    answer: "THE GOOD, THE BAD AND THE UGLY",
    year: "1966",
    tag: "classic"
  },
  {
    id: "f_1655",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Good%2C%20the%20Bad%20and%20the%20Ugly%20%281966%29%20-%20Frame%2009.webp",
    answer: "THE GOOD, THE BAD AND THE UGLY",
    year: "1966",
    tag: "classic"
  },
  {
    id: "f_1656",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Good%2C%20the%20Bad%20and%20the%20Ugly%20%281966%29%20-%20Frame%2010.webp",
    answer: "THE GOOD, THE BAD AND THE UGLY",
    year: "1966",
    tag: "classic"
  },
  {
    id: "f_1657",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Grand%20Budapest%20Hotel%20%282014%29%20-%20Frame%2001.webp",
    answer: "THE GRAND BUDAPEST HOTEL",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1658",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Grand%20Budapest%20Hotel%20%282014%29%20-%20Frame%2002.webp",
    answer: "THE GRAND BUDAPEST HOTEL",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1659",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Grand%20Budapest%20Hotel%20%282014%29%20-%20Frame%2003.webp",
    answer: "THE GRAND BUDAPEST HOTEL",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1660",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Grand%20Budapest%20Hotel%20%282014%29%20-%20Frame%2004.webp",
    answer: "THE GRAND BUDAPEST HOTEL",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1661",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Grand%20Budapest%20Hotel%20%282014%29%20-%20Frame%2005.webp",
    answer: "THE GRAND BUDAPEST HOTEL",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1662",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Grand%20Budapest%20Hotel%20%282014%29%20-%20Frame%2007.webp",
    answer: "THE GRAND BUDAPEST HOTEL",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1663",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Grand%20Budapest%20Hotel%20%282014%29%20-%20Frame%2009.webp",
    answer: "THE GRAND BUDAPEST HOTEL",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1664",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Grand%20Budapest%20Hotel%20%282014%29%20-%20Frame%2010.webp",
    answer: "THE GRAND BUDAPEST HOTEL",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1665",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Grand%20Budapest%20Hotel%20%282014%29%20-%20Frame%2011.webp",
    answer: "THE GRAND BUDAPEST HOTEL",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1666",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Great%20Indian%20Family%20%282023%29%20-%20Frame%2001.webp",
    answer: "THE GREAT INDIAN FAMILY",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1667",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Great%20Indian%20Family%20%282023%29%20-%20Frame%2002.webp",
    answer: "THE GREAT INDIAN FAMILY",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1668",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Great%20Indian%20Family%20%282023%29%20-%20Frame%2003.webp",
    answer: "THE GREAT INDIAN FAMILY",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1669",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hobbit%20-%20An%20Unexpected%20Journey%20%282012%29%20-%20Frame%2001.webp",
    answer: "THE HOBBIT - AN UNEXPECTED JOURNEY",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1670",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hobbit%20-%20An%20Unexpected%20Journey%20%282012%29%20-%20Frame%2002.webp",
    answer: "THE HOBBIT - AN UNEXPECTED JOURNEY",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1671",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hobbit%20-%20An%20Unexpected%20Journey%20%282012%29%20-%20Frame%2004.webp",
    answer: "THE HOBBIT - AN UNEXPECTED JOURNEY",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1672",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hobbit%20-%20An%20Unexpected%20Journey%20%282012%29%20-%20Frame%2005.webp",
    answer: "THE HOBBIT - AN UNEXPECTED JOURNEY",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1673",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hobbit%20-%20An%20Unexpected%20Journey%20%282012%29%20-%20Frame%2007.webp",
    answer: "THE HOBBIT - AN UNEXPECTED JOURNEY",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1674",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hobbit%20-%20An%20Unexpected%20Journey%20%282012%29%20-%20Frame%2008.webp",
    answer: "THE HOBBIT - AN UNEXPECTED JOURNEY",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1675",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hobbit%20-%20An%20Unexpected%20Journey%20%282012%29%20-%20Frame%2009.webp",
    answer: "THE HOBBIT - AN UNEXPECTED JOURNEY",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1676",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hobbit%20-%20An%20Unexpected%20Journey%20%282012%29%20-%20Frame%2011.webp",
    answer: "THE HOBBIT - AN UNEXPECTED JOURNEY",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1677",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hobbit%20-%20The%20Battle%20of%20the%20Five%20Armies%20%282014%29%20-%20Frame%2001.webp",
    answer: "THE HOBBIT - THE BATTLE OF THE FIVE ARMIES",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1678",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hobbit%20-%20The%20Battle%20of%20the%20Five%20Armies%20%282014%29%20-%20Frame%2002.webp",
    answer: "THE HOBBIT - THE BATTLE OF THE FIVE ARMIES",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1679",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hobbit%20-%20The%20Battle%20of%20the%20Five%20Armies%20%282014%29%20-%20Frame%2003.webp",
    answer: "THE HOBBIT - THE BATTLE OF THE FIVE ARMIES",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1680",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hobbit%20-%20The%20Battle%20of%20the%20Five%20Armies%20%282014%29%20-%20Frame%2004.webp",
    answer: "THE HOBBIT - THE BATTLE OF THE FIVE ARMIES",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1681",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hobbit%20-%20The%20Battle%20of%20the%20Five%20Armies%20%282014%29%20-%20Frame%2005.webp",
    answer: "THE HOBBIT - THE BATTLE OF THE FIVE ARMIES",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1682",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hobbit%20-%20The%20Battle%20of%20the%20Five%20Armies%20%282014%29%20-%20Frame%2006.webp",
    answer: "THE HOBBIT - THE BATTLE OF THE FIVE ARMIES",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1683",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hobbit%20-%20The%20Battle%20of%20the%20Five%20Armies%20%282014%29%20-%20Frame%2007.webp",
    answer: "THE HOBBIT - THE BATTLE OF THE FIVE ARMIES",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1684",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hobbit%20-%20The%20Battle%20of%20the%20Five%20Armies%20%282014%29%20-%20Frame%2008.webp",
    answer: "THE HOBBIT - THE BATTLE OF THE FIVE ARMIES",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1685",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hobbit%20-%20The%20Battle%20of%20the%20Five%20Armies%20%282014%29%20-%20Frame%2009.webp",
    answer: "THE HOBBIT - THE BATTLE OF THE FIVE ARMIES",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1686",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hobbit%20-%20The%20Battle%20of%20the%20Five%20Armies%20%282014%29%20-%20Frame%2010.webp",
    answer: "THE HOBBIT - THE BATTLE OF THE FIVE ARMIES",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1687",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hobbit%20-%20The%20Battle%20of%20the%20Five%20Armies%20%282014%29%20-%20Frame%2011.webp",
    answer: "THE HOBBIT - THE BATTLE OF THE FIVE ARMIES",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1688",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hobbit%20-%20The%20Desolation%20of%20Smaug%20%282013%29%20-%20Frame%2001.webp",
    answer: "THE HOBBIT - THE DESOLATION OF SMAUG",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1689",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hobbit%20-%20The%20Desolation%20of%20Smaug%20%282013%29%20-%20Frame%2002.webp",
    answer: "THE HOBBIT - THE DESOLATION OF SMAUG",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1690",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hobbit%20-%20The%20Desolation%20of%20Smaug%20%282013%29%20-%20Frame%2006.webp",
    answer: "THE HOBBIT - THE DESOLATION OF SMAUG",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1691",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hobbit%20-%20The%20Desolation%20of%20Smaug%20%282013%29%20-%20Frame%2008.webp",
    answer: "THE HOBBIT - THE DESOLATION OF SMAUG",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1692",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hobbit%20-%20The%20Desolation%20of%20Smaug%20%282013%29%20-%20Frame%2009.webp",
    answer: "THE HOBBIT - THE DESOLATION OF SMAUG",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1693",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hobbit%20-%20The%20Desolation%20of%20Smaug%20%282013%29%20-%20Frame%2010.webp",
    answer: "THE HOBBIT - THE DESOLATION OF SMAUG",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1694",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hobbit%20-%20The%20Desolation%20of%20Smaug%20%282013%29%20-%20Frame%2011.webp",
    answer: "THE HOBBIT - THE DESOLATION OF SMAUG",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1695",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hunger%20Games%20%282012%29%20-%20Frame%2003.webp",
    answer: "THE HUNGER GAMES",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1696",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hunger%20Games%20-%20Catching%20Fire%20%282013%29%20-%20Frame%2004.webp",
    answer: "THE HUNGER GAMES - CATCHING FIRE",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1697",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hunger%20Games%20-%20Catching%20Fire%20%282013%29%20-%20Frame%2006.webp",
    answer: "THE HUNGER GAMES - CATCHING FIRE",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1698",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hunger%20Games%20-%20Catching%20Fire%20%282013%29%20-%20Frame%2008.webp",
    answer: "THE HUNGER GAMES - CATCHING FIRE",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1699",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hunger%20Games%20-%20Catching%20Fire%20%282013%29%20-%20Frame%2009.webp",
    answer: "THE HUNGER GAMES - CATCHING FIRE",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1700",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hunger%20Games%20-%20Catching%20Fire%20%282013%29%20-%20Frame%2010.webp",
    answer: "THE HUNGER GAMES - CATCHING FIRE",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1701",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hunger%20Games%20-%20Catching%20Fire%20%282013%29%20-%20Frame%2011.webp",
    answer: "THE HUNGER GAMES - CATCHING FIRE",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1702",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hunger%20Games%20-%20Mockingjay%20-%20Part%201%20%282014%29%20-%20Frame%2004.webp",
    answer: "THE HUNGER GAMES - MOCKINGJAY - PART 1",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1703",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hunger%20Games%20-%20Mockingjay%20-%20Part%201%20%282014%29%20-%20Frame%2006.webp",
    answer: "THE HUNGER GAMES - MOCKINGJAY - PART 1",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1704",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hunger%20Games%20-%20Mockingjay%20-%20Part%201%20%282014%29%20-%20Frame%2009.webp",
    answer: "THE HUNGER GAMES - MOCKINGJAY - PART 1",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1705",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hunger%20Games%20-%20Mockingjay%20-%20Part%201%20%282014%29%20-%20Frame%2010.webp",
    answer: "THE HUNGER GAMES - MOCKINGJAY - PART 1",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1706",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hunger%20Games%20-%20Mockingjay%20-%20Part%202%20%282015%29%20-%20Frame%2001.webp",
    answer: "THE HUNGER GAMES - MOCKINGJAY - PART 2",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1707",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hunger%20Games%20-%20Mockingjay%20-%20Part%202%20%282015%29%20-%20Frame%2002.webp",
    answer: "THE HUNGER GAMES - MOCKINGJAY - PART 2",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1708",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hunger%20Games%20-%20Mockingjay%20-%20Part%202%20%282015%29%20-%20Frame%2004.webp",
    answer: "THE HUNGER GAMES - MOCKINGJAY - PART 2",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1709",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hurt%20Locker%20%282008%29%20-%20Frame%2003.webp",
    answer: "THE HURT LOCKER",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_1710",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Hurt%20Locker%20%282008%29%20-%20Frame%2011.webp",
    answer: "THE HURT LOCKER",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_1711",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Incredible%20Hulk%20%282008%29%20-%20Frame%2001.webp",
    answer: "THE INCREDIBLE HULK",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_1712",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Incredible%20Hulk%20%282008%29%20-%20Frame%2002.webp",
    answer: "THE INCREDIBLE HULK",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_1713",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Incredible%20Hulk%20%282008%29%20-%20Frame%2004.webp",
    answer: "THE INCREDIBLE HULK",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_1714",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Incredible%20Hulk%20%282008%29%20-%20Frame%2011.webp",
    answer: "THE INCREDIBLE HULK",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_1715",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20India%20Story%20%282026%29%20-%20Frame%2001.webp",
    answer: "THE INDIA STORY",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1716",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20India%20Story%20%282026%29%20-%20Frame%2002.webp",
    answer: "THE INDIA STORY",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1717",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20India%20Story%20%282026%29%20-%20Frame%2003.webp",
    answer: "THE INDIA STORY",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1718",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lion%20King%20%281994%29%20-%20Frame%2001.webp",
    answer: "THE LION KING",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_1719",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lion%20King%20%281994%29%20-%20Frame%2002.webp",
    answer: "THE LION KING",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_1720",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lion%20King%20%281994%29%20-%20Frame%2003.webp",
    answer: "THE LION KING",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_1721",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lion%20King%20%281994%29%20-%20Frame%2005.webp",
    answer: "THE LION KING",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_1722",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lion%20King%20%281994%29%20-%20Frame%2006.webp",
    answer: "THE LION KING",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_1723",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lion%20King%20%281994%29%20-%20Frame%2007.webp",
    answer: "THE LION KING",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_1724",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lion%20King%20%281994%29%20-%20Frame%2008.webp",
    answer: "THE LION KING",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_1725",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lion%20King%20%281994%29%20-%20Frame%2010.webp",
    answer: "THE LION KING",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_1726",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lord%20of%20the%20Rings%20-%20The%20Fellowship%20of%20the%20Ring%20%282001%29%20-%20Frame%2002.webp",
    answer: "THE LORD OF THE RINGS - THE FELLOWSHIP OF THE RING",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_1727",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lord%20of%20the%20Rings%20-%20The%20Fellowship%20of%20the%20Ring%20%282001%29%20-%20Frame%2003.webp",
    answer: "THE LORD OF THE RINGS - THE FELLOWSHIP OF THE RING",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_1728",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lord%20of%20the%20Rings%20-%20The%20Fellowship%20of%20the%20Ring%20%282001%29%20-%20Frame%2004.webp",
    answer: "THE LORD OF THE RINGS - THE FELLOWSHIP OF THE RING",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_1729",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lord%20of%20the%20Rings%20-%20The%20Fellowship%20of%20the%20Ring%20%282001%29%20-%20Frame%2005.webp",
    answer: "THE LORD OF THE RINGS - THE FELLOWSHIP OF THE RING",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_1730",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lord%20of%20the%20Rings%20-%20The%20Fellowship%20of%20the%20Ring%20%282001%29%20-%20Frame%2007.webp",
    answer: "THE LORD OF THE RINGS - THE FELLOWSHIP OF THE RING",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_1731",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lord%20of%20the%20Rings%20-%20The%20Fellowship%20of%20the%20Ring%20%282001%29%20-%20Frame%2011.webp",
    answer: "THE LORD OF THE RINGS - THE FELLOWSHIP OF THE RING",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_1732",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lord%20of%20the%20Rings%20-%20The%20Fellowship%20of%20the%20Ring%20%282001%29%20-%20Frame%2012.webp",
    answer: "THE LORD OF THE RINGS - THE FELLOWSHIP OF THE RING",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_1733",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lord%20of%20the%20Rings%20-%20The%20Return%20of%20the%20King%20%282003%29%20-%20Frame%2001.webp",
    answer: "THE LORD OF THE RINGS - THE RETURN OF THE KING",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_1734",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lord%20of%20the%20Rings%20-%20The%20Return%20of%20the%20King%20%282003%29%20-%20Frame%2002.webp",
    answer: "THE LORD OF THE RINGS - THE RETURN OF THE KING",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_1735",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lord%20of%20the%20Rings%20-%20The%20Return%20of%20the%20King%20%282003%29%20-%20Frame%2004.webp",
    answer: "THE LORD OF THE RINGS - THE RETURN OF THE KING",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_1736",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lord%20of%20the%20Rings%20-%20The%20Return%20of%20the%20King%20%282003%29%20-%20Frame%2010.webp",
    answer: "THE LORD OF THE RINGS - THE RETURN OF THE KING",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_1737",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lord%20of%20the%20Rings%20-%20The%20Two%20Towers%20%282002%29%20-%20Frame%2001.webp",
    answer: "THE LORD OF THE RINGS - THE TWO TOWERS",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1738",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lord%20of%20the%20Rings%20-%20The%20Two%20Towers%20%282002%29%20-%20Frame%2002.webp",
    answer: "THE LORD OF THE RINGS - THE TWO TOWERS",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1739",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lord%20of%20the%20Rings%20-%20The%20Two%20Towers%20%282002%29%20-%20Frame%2003.webp",
    answer: "THE LORD OF THE RINGS - THE TWO TOWERS",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1740",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lord%20of%20the%20Rings%20-%20The%20Two%20Towers%20%282002%29%20-%20Frame%2004.webp",
    answer: "THE LORD OF THE RINGS - THE TWO TOWERS",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1741",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lord%20of%20the%20Rings%20-%20The%20Two%20Towers%20%282002%29%20-%20Frame%2005.webp",
    answer: "THE LORD OF THE RINGS - THE TWO TOWERS",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1742",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lord%20of%20the%20Rings%20-%20The%20Two%20Towers%20%282002%29%20-%20Frame%2006.webp",
    answer: "THE LORD OF THE RINGS - THE TWO TOWERS",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1743",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lord%20of%20the%20Rings%20-%20The%20Two%20Towers%20%282002%29%20-%20Frame%2007.webp",
    answer: "THE LORD OF THE RINGS - THE TWO TOWERS",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1744",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lord%20of%20the%20Rings%20-%20The%20Two%20Towers%20%282002%29%20-%20Frame%2008.webp",
    answer: "THE LORD OF THE RINGS - THE TWO TOWERS",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1745",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lord%20of%20the%20Rings%20-%20The%20Two%20Towers%20%282002%29%20-%20Frame%2009.webp",
    answer: "THE LORD OF THE RINGS - THE TWO TOWERS",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1746",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lord%20of%20the%20Rings%20-%20The%20Two%20Towers%20%282002%29%20-%20Frame%2010.webp",
    answer: "THE LORD OF THE RINGS - THE TWO TOWERS",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1747",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lord%20of%20the%20Rings%20-%20The%20Two%20Towers%20%282002%29%20-%20Frame%2011.webp",
    answer: "THE LORD OF THE RINGS - THE TWO TOWERS",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1748",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lord%20of%20the%20Rings%20-%20The%20Two%20Towers%20%282002%29%20-%20Frame%2012.webp",
    answer: "THE LORD OF THE RINGS - THE TWO TOWERS",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1749",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lost%20World%20-%20Jurassic%20Park%20%281997%29%20-%20Frame%2003.webp",
    answer: "THE LOST WORLD - JURASSIC PARK",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_1750",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lost%20World%20-%20Jurassic%20Park%20%281997%29%20-%20Frame%2009.webp",
    answer: "THE LOST WORLD - JURASSIC PARK",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_1751",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lost%20World%20-%20Jurassic%20Park%20%281997%29%20-%20Frame%2011.webp",
    answer: "THE LOST WORLD - JURASSIC PARK",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_1752",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lunchbox%20%282013%29%20-%20Frame%2001.webp",
    answer: "THE LUNCHBOX",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1753",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lunchbox%20%282013%29%20-%20Frame%2002.webp",
    answer: "THE LUNCHBOX",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1754",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Lunchbox%20%282013%29%20-%20Frame%2003.webp",
    answer: "THE LUNCHBOX",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1755",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Marvels%20%282023%29%20-%20Frame%2001.webp",
    answer: "THE MARVELS",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1756",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Marvels%20%282023%29%20-%20Frame%2002.webp",
    answer: "THE MARVELS",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1757",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Marvels%20%282023%29%20-%20Frame%2004.webp",
    answer: "THE MARVELS",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1758",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Marvels%20%282023%29%20-%20Frame%2008.webp",
    answer: "THE MARVELS",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1759",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Matrix%20%281999%29%20-%20Frame%2003.webp",
    answer: "THE MATRIX",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_1760",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Matrix%20%281999%29%20-%20Frame%2004.webp",
    answer: "THE MATRIX",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_1761",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Matrix%20%281999%29%20-%20Frame%2007.webp",
    answer: "THE MATRIX",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_1762",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Matrix%20%281999%29%20-%20Frame%2010.webp",
    answer: "THE MATRIX",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_1763",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Matrix%20%281999%29%20-%20Frame%2012.webp",
    answer: "THE MATRIX",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_1764",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Matrix%20Reloaded%20%282003%29%20-%20Frame%2001.webp",
    answer: "THE MATRIX RELOADED",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_1765",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Matrix%20Reloaded%20%282003%29%20-%20Frame%2002.webp",
    answer: "THE MATRIX RELOADED",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_1766",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Matrix%20Reloaded%20%282003%29%20-%20Frame%2003.webp",
    answer: "THE MATRIX RELOADED",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_1767",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Matrix%20Reloaded%20%282003%29%20-%20Frame%2004.webp",
    answer: "THE MATRIX RELOADED",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_1768",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Matrix%20Reloaded%20%282003%29%20-%20Frame%2005.webp",
    answer: "THE MATRIX RELOADED",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_1769",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Matrix%20Reloaded%20%282003%29%20-%20Frame%2006.webp",
    answer: "THE MATRIX RELOADED",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_1770",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Matrix%20Reloaded%20%282003%29%20-%20Frame%2007.webp",
    answer: "THE MATRIX RELOADED",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_1771",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Matrix%20Reloaded%20%282003%29%20-%20Frame%2009.webp",
    answer: "THE MATRIX RELOADED",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_1772",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Matrix%20Reloaded%20%282003%29%20-%20Frame%2010.webp",
    answer: "THE MATRIX RELOADED",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_1773",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Matrix%20Resurrections%20%282021%29%20-%20Frame%2001.webp",
    answer: "THE MATRIX RESURRECTIONS",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1774",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Matrix%20Resurrections%20%282021%29%20-%20Frame%2002.webp",
    answer: "THE MATRIX RESURRECTIONS",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1775",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Matrix%20Resurrections%20%282021%29%20-%20Frame%2003.webp",
    answer: "THE MATRIX RESURRECTIONS",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1776",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Matrix%20Resurrections%20%282021%29%20-%20Frame%2004.webp",
    answer: "THE MATRIX RESURRECTIONS",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1777",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Matrix%20Resurrections%20%282021%29%20-%20Frame%2005.webp",
    answer: "THE MATRIX RESURRECTIONS",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1778",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Matrix%20Resurrections%20%282021%29%20-%20Frame%2006.webp",
    answer: "THE MATRIX RESURRECTIONS",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1779",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Matrix%20Resurrections%20%282021%29%20-%20Frame%2007.webp",
    answer: "THE MATRIX RESURRECTIONS",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1780",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Matrix%20Resurrections%20%282021%29%20-%20Frame%2008.webp",
    answer: "THE MATRIX RESURRECTIONS",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1781",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Matrix%20Resurrections%20%282021%29%20-%20Frame%2009.webp",
    answer: "THE MATRIX RESURRECTIONS",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1782",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Matrix%20Resurrections%20%282021%29%20-%20Frame%2010.webp",
    answer: "THE MATRIX RESURRECTIONS",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1783",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Matrix%20Resurrections%20%282021%29%20-%20Frame%2011.webp",
    answer: "THE MATRIX RESURRECTIONS",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1784",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Matrix%20Revolutions%20%282003%29%20-%20Frame%2004.webp",
    answer: "THE MATRIX REVOLUTIONS",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_1785",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Matrix%20Revolutions%20%282003%29%20-%20Frame%2005.webp",
    answer: "THE MATRIX REVOLUTIONS",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_1786",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Matrix%20Revolutions%20%282003%29%20-%20Frame%2006.webp",
    answer: "THE MATRIX REVOLUTIONS",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_1787",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Matrix%20Revolutions%20%282003%29%20-%20Frame%2011.webp",
    answer: "THE MATRIX REVOLUTIONS",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_1788",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Paradise%20%282026%29%20-%20Frame%2001.webp",
    answer: "THE PARADISE",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1789",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Paradise%20%282026%29%20-%20Frame%2002.webp",
    answer: "THE PARADISE",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1790",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Paradise%20%282026%29%20-%20Frame%2003.webp",
    answer: "THE PARADISE",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1791",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Pianist%20%282002%29%20-%20Frame%2001.webp",
    answer: "THE PIANIST",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1792",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Pianist%20%282002%29%20-%20Frame%2002.webp",
    answer: "THE PIANIST",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1793",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Pianist%20%282002%29%20-%20Frame%2003.webp",
    answer: "THE PIANIST",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1794",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Pianist%20%282002%29%20-%20Frame%2004.webp",
    answer: "THE PIANIST",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1795",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Pianist%20%282002%29%20-%20Frame%2005.webp",
    answer: "THE PIANIST",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1796",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Pianist%20%282002%29%20-%20Frame%2007.webp",
    answer: "THE PIANIST",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1797",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Pianist%20%282002%29%20-%20Frame%2008.webp",
    answer: "THE PIANIST",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1798",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Pianist%20%282002%29%20-%20Frame%2009.webp",
    answer: "THE PIANIST",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1799",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Pianist%20%282002%29%20-%20Frame%2010.webp",
    answer: "THE PIANIST",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_1800",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Prestige%20%282006%29%20-%20Frame%2002.webp",
    answer: "THE PRESTIGE",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_1801",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Prestige%20%282006%29%20-%20Frame%2004.webp",
    answer: "THE PRESTIGE",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_1802",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Punisher%20%282004%29%20-%20Frame%2001.webp",
    answer: "THE PUNISHER",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_1803",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Revenant%20%282015%29%20-%20Frame%2001.webp",
    answer: "THE REVENANT",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1804",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Revenant%20%282015%29%20-%20Frame%2002.webp",
    answer: "THE REVENANT",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1805",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Revenant%20%282015%29%20-%20Frame%2004.webp",
    answer: "THE REVENANT",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1806",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Revenant%20%282015%29%20-%20Frame%2005.webp",
    answer: "THE REVENANT",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1807",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Revenant%20%282015%29%20-%20Frame%2006.webp",
    answer: "THE REVENANT",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1808",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Revenant%20%282015%29%20-%20Frame%2007.webp",
    answer: "THE REVENANT",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1809",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Revenant%20%282015%29%20-%20Frame%2008.webp",
    answer: "THE REVENANT",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1810",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Revenant%20%282015%29%20-%20Frame%2009.webp",
    answer: "THE REVENANT",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1811",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Revenant%20%282015%29%20-%20Frame%2010.webp",
    answer: "THE REVENANT",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1812",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Revenant%20%282015%29%20-%20Frame%2011.webp",
    answer: "THE REVENANT",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_1813",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Shawshank%20Redemption%20%281994%29%20-%20Frame%2001.webp",
    answer: "THE SHAWSHANK REDEMPTION",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_1814",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Shawshank%20Redemption%20%281994%29%20-%20Frame%2003.webp",
    answer: "THE SHAWSHANK REDEMPTION",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_1815",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Shawshank%20Redemption%20%281994%29%20-%20Frame%2006.webp",
    answer: "THE SHAWSHANK REDEMPTION",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_1816",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Shawshank%20Redemption%20%281994%29%20-%20Frame%2007.webp",
    answer: "THE SHAWSHANK REDEMPTION",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_1817",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Shawshank%20Redemption%20%281994%29%20-%20Frame%2008.webp",
    answer: "THE SHAWSHANK REDEMPTION",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_1818",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Shawshank%20Redemption%20%281994%29%20-%20Frame%2009.webp",
    answer: "THE SHAWSHANK REDEMPTION",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_1819",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Shawshank%20Redemption%20%281994%29%20-%20Frame%2010.webp",
    answer: "THE SHAWSHANK REDEMPTION",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_1820",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Shawshank%20Redemption%20%281994%29%20-%20Frame%2011.webp",
    answer: "THE SHAWSHANK REDEMPTION",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_1821",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Shining%20%281980%29%20-%20Frame%2004.webp",
    answer: "THE SHINING",
    year: "1980",
    tag: "classic"
  },
  {
    id: "f_1822",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Shining%20%281980%29%20-%20Frame%2005.webp",
    answer: "THE SHINING",
    year: "1980",
    tag: "classic"
  },
  {
    id: "f_1823",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Shining%20%281980%29%20-%20Frame%2011.webp",
    answer: "THE SHINING",
    year: "1980",
    tag: "classic"
  },
  {
    id: "f_1824",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Silence%20of%20the%20Lambs%20%281991%29%20-%20Frame%2001.webp",
    answer: "THE SILENCE OF THE LAMBS",
    year: "1991",
    tag: "classic"
  },
  {
    id: "f_1825",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Silence%20of%20the%20Lambs%20%281991%29%20-%20Frame%2003.webp",
    answer: "THE SILENCE OF THE LAMBS",
    year: "1991",
    tag: "classic"
  },
  {
    id: "f_1826",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Silence%20of%20the%20Lambs%20%281991%29%20-%20Frame%2004.webp",
    answer: "THE SILENCE OF THE LAMBS",
    year: "1991",
    tag: "classic"
  },
  {
    id: "f_1827",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Silence%20of%20the%20Lambs%20%281991%29%20-%20Frame%2005.webp",
    answer: "THE SILENCE OF THE LAMBS",
    year: "1991",
    tag: "classic"
  },
  {
    id: "f_1828",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Silence%20of%20the%20Lambs%20%281991%29%20-%20Frame%2006.webp",
    answer: "THE SILENCE OF THE LAMBS",
    year: "1991",
    tag: "classic"
  },
  {
    id: "f_1829",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Silence%20of%20the%20Lambs%20%281991%29%20-%20Frame%2007.webp",
    answer: "THE SILENCE OF THE LAMBS",
    year: "1991",
    tag: "classic"
  },
  {
    id: "f_1830",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Silence%20of%20the%20Lambs%20%281991%29%20-%20Frame%2008.webp",
    answer: "THE SILENCE OF THE LAMBS",
    year: "1991",
    tag: "classic"
  },
  {
    id: "f_1831",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Silence%20of%20the%20Lambs%20%281991%29%20-%20Frame%2010.webp",
    answer: "THE SILENCE OF THE LAMBS",
    year: "1991",
    tag: "classic"
  },
  {
    id: "f_1832",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Sixth%20Sense%20%281999%29%20-%20Frame%2001.webp",
    answer: "THE SIXTH SENSE",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_1833",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Sixth%20Sense%20%281999%29%20-%20Frame%2002.webp",
    answer: "THE SIXTH SENSE",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_1834",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Sixth%20Sense%20%281999%29%20-%20Frame%2003.webp",
    answer: "THE SIXTH SENSE",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_1835",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Sixth%20Sense%20%281999%29%20-%20Frame%2004.webp",
    answer: "THE SIXTH SENSE",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_1836",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Sixth%20Sense%20%281999%29%20-%20Frame%2005.webp",
    answer: "THE SIXTH SENSE",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_1837",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Sixth%20Sense%20%281999%29%20-%20Frame%2006.webp",
    answer: "THE SIXTH SENSE",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_1838",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Sixth%20Sense%20%281999%29%20-%20Frame%2007.webp",
    answer: "THE SIXTH SENSE",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_1839",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Sixth%20Sense%20%281999%29%20-%20Frame%2008.webp",
    answer: "THE SIXTH SENSE",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_1840",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Sixth%20Sense%20%281999%29%20-%20Frame%2009.webp",
    answer: "THE SIXTH SENSE",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_1841",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Sixth%20Sense%20%281999%29%20-%20Frame%2011.webp",
    answer: "THE SIXTH SENSE",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_1842",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Social%20Network%20%282010%29%20-%20Frame%2002.webp",
    answer: "THE SOCIAL NETWORK",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_1843",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Social%20Network%20%282010%29%20-%20Frame%2003.webp",
    answer: "THE SOCIAL NETWORK",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_1844",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Social%20Network%20%282010%29%20-%20Frame%2004.webp",
    answer: "THE SOCIAL NETWORK",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_1845",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Social%20Network%20%282010%29%20-%20Frame%2005.webp",
    answer: "THE SOCIAL NETWORK",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_1846",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Social%20Network%20%282010%29%20-%20Frame%2006.webp",
    answer: "THE SOCIAL NETWORK",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_1847",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Social%20Network%20%282010%29%20-%20Frame%2007.webp",
    answer: "THE SOCIAL NETWORK",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_1848",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Social%20Network%20%282010%29%20-%20Frame%2008.webp",
    answer: "THE SOCIAL NETWORK",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_1849",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Social%20Network%20%282010%29%20-%20Frame%2011.webp",
    answer: "THE SOCIAL NETWORK",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_1850",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Terminator%20%281984%29%20-%20Frame%2011.webp",
    answer: "THE TERMINATOR",
    year: "1984",
    tag: "classic"
  },
  {
    id: "f_1851",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Thing%20%281982%29%20-%20Frame%2001.webp",
    answer: "THE THING",
    year: "1982",
    tag: "classic"
  },
  {
    id: "f_1852",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Thing%20%281982%29%20-%20Frame%2004.webp",
    answer: "THE THING",
    year: "1982",
    tag: "classic"
  },
  {
    id: "f_1853",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Thing%20%281982%29%20-%20Frame%2005.webp",
    answer: "THE THING",
    year: "1982",
    tag: "classic"
  },
  {
    id: "f_1854",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Thing%20%281982%29%20-%20Frame%2007.webp",
    answer: "THE THING",
    year: "1982",
    tag: "classic"
  },
  {
    id: "f_1855",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Thing%20%281982%29%20-%20Frame%2009.webp",
    answer: "THE THING",
    year: "1982",
    tag: "classic"
  },
  {
    id: "f_1856",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Truman%20Show%20%281998%29%20-%20Frame%2001.webp",
    answer: "THE TRUMAN SHOW",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_1857",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Truman%20Show%20%281998%29%20-%20Frame%2002.webp",
    answer: "THE TRUMAN SHOW",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_1858",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Truman%20Show%20%281998%29%20-%20Frame%2003.webp",
    answer: "THE TRUMAN SHOW",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_1859",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Truman%20Show%20%281998%29%20-%20Frame%2004.webp",
    answer: "THE TRUMAN SHOW",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_1860",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Truman%20Show%20%281998%29%20-%20Frame%2005.webp",
    answer: "THE TRUMAN SHOW",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_1861",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Truman%20Show%20%281998%29%20-%20Frame%2006.webp",
    answer: "THE TRUMAN SHOW",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_1862",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Truman%20Show%20%281998%29%20-%20Frame%2007.webp",
    answer: "THE TRUMAN SHOW",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_1863",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Truman%20Show%20%281998%29%20-%20Frame%2008.webp",
    answer: "THE TRUMAN SHOW",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_1864",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Truman%20Show%20%281998%29%20-%20Frame%2009.webp",
    answer: "THE TRUMAN SHOW",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_1865",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Truman%20Show%20%281998%29%20-%20Frame%2010.webp",
    answer: "THE TRUMAN SHOW",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_1866",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Truman%20Show%20%281998%29%20-%20Frame%2011.webp",
    answer: "THE TRUMAN SHOW",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_1867",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Twilight%20Saga%20-%20Breaking%20Dawn%20-%20Part%201%20%282011%29%20-%20Frame%2002.webp",
    answer: "THE TWILIGHT SAGA - BREAKING DAWN - PART 1",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_1868",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Twilight%20Saga%20-%20Breaking%20Dawn%20-%20Part%201%20%282011%29%20-%20Frame%2009.webp",
    answer: "THE TWILIGHT SAGA - BREAKING DAWN - PART 1",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_1869",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Twilight%20Saga%20-%20Breaking%20Dawn%20-%20Part%202%20%282012%29%20-%20Frame%2001.webp",
    answer: "THE TWILIGHT SAGA - BREAKING DAWN - PART 2",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_1870",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Twilight%20Saga%20-%20Eclipse%20%282010%29%20-%20Frame%2001.webp",
    answer: "THE TWILIGHT SAGA - ECLIPSE",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_1871",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Twilight%20Saga%20-%20Eclipse%20%282010%29%20-%20Frame%2005.webp",
    answer: "THE TWILIGHT SAGA - ECLIPSE",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_1872",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Twilight%20Saga%20-%20Eclipse%20%282010%29%20-%20Frame%2007.webp",
    answer: "THE TWILIGHT SAGA - ECLIPSE",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_1873",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Twilight%20Saga%20-%20Eclipse%20%282010%29%20-%20Frame%2010.webp",
    answer: "THE TWILIGHT SAGA - ECLIPSE",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_1874",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Twilight%20Saga%20-%20Eclipse%20%282010%29%20-%20Frame%2011.webp",
    answer: "THE TWILIGHT SAGA - ECLIPSE",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_1875",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Twilight%20Saga%20-%20New%20Moon%20%282009%29%20-%20Frame%2002.webp",
    answer: "THE TWILIGHT SAGA - NEW MOON",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_1876",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Untouchables%20%281987%29%20-%20Frame%2001.webp",
    answer: "THE UNTOUCHABLES",
    year: "1987",
    tag: "classic"
  },
  {
    id: "f_1877",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Untouchables%20%281987%29%20-%20Frame%2002.webp",
    answer: "THE UNTOUCHABLES",
    year: "1987",
    tag: "classic"
  },
  {
    id: "f_1878",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Untouchables%20%281987%29%20-%20Frame%2003.webp",
    answer: "THE UNTOUCHABLES",
    year: "1987",
    tag: "classic"
  },
  {
    id: "f_1879",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Untouchables%20%281987%29%20-%20Frame%2004.webp",
    answer: "THE UNTOUCHABLES",
    year: "1987",
    tag: "classic"
  },
  {
    id: "f_1880",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Untouchables%20%281987%29%20-%20Frame%2005.webp",
    answer: "THE UNTOUCHABLES",
    year: "1987",
    tag: "classic"
  },
  {
    id: "f_1881",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Untouchables%20%281987%29%20-%20Frame%2006.webp",
    answer: "THE UNTOUCHABLES",
    year: "1987",
    tag: "classic"
  },
  {
    id: "f_1882",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Untouchables%20%281987%29%20-%20Frame%2007.webp",
    answer: "THE UNTOUCHABLES",
    year: "1987",
    tag: "classic"
  },
  {
    id: "f_1883",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Untouchables%20%281987%29%20-%20Frame%2008.webp",
    answer: "THE UNTOUCHABLES",
    year: "1987",
    tag: "classic"
  },
  {
    id: "f_1884",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Untouchables%20%281987%29%20-%20Frame%2009.webp",
    answer: "THE UNTOUCHABLES",
    year: "1987",
    tag: "classic"
  },
  {
    id: "f_1885",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Untouchables%20%281987%29%20-%20Frame%2010.webp",
    answer: "THE UNTOUCHABLES",
    year: "1987",
    tag: "classic"
  },
  {
    id: "f_1886",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Untouchables%20%281987%29%20-%20Frame%2011.webp",
    answer: "THE UNTOUCHABLES",
    year: "1987",
    tag: "classic"
  },
  {
    id: "f_1887",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Usual%20Suspects%20%281995%29%20-%20Frame%2001.webp",
    answer: "THE USUAL SUSPECTS",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_1888",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Usual%20Suspects%20%281995%29%20-%20Frame%2002.webp",
    answer: "THE USUAL SUSPECTS",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_1889",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Usual%20Suspects%20%281995%29%20-%20Frame%2004.webp",
    answer: "THE USUAL SUSPECTS",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_1890",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Usual%20Suspects%20%281995%29%20-%20Frame%2005.webp",
    answer: "THE USUAL SUSPECTS",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_1891",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Usual%20Suspects%20%281995%29%20-%20Frame%2006.webp",
    answer: "THE USUAL SUSPECTS",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_1892",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Usual%20Suspects%20%281995%29%20-%20Frame%2007.webp",
    answer: "THE USUAL SUSPECTS",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_1893",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Usual%20Suspects%20%281995%29%20-%20Frame%2008.webp",
    answer: "THE USUAL SUSPECTS",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_1894",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Usual%20Suspects%20%281995%29%20-%20Frame%2009.webp",
    answer: "THE USUAL SUSPECTS",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_1895",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Usual%20Suspects%20%281995%29%20-%20Frame%2010.webp",
    answer: "THE USUAL SUSPECTS",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_1896",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Usual%20Suspects%20%281995%29%20-%20Frame%2011.webp",
    answer: "THE USUAL SUSPECTS",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_1897",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Wolf%20of%20Wall%20Street%20%282013%29%20-%20Frame%2001.webp",
    answer: "THE WOLF OF WALL STREET",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1898",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Wolf%20of%20Wall%20Street%20%282013%29%20-%20Frame%2002.webp",
    answer: "THE WOLF OF WALL STREET",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1899",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Wolf%20of%20Wall%20Street%20%282013%29%20-%20Frame%2003.webp",
    answer: "THE WOLF OF WALL STREET",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1900",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Wolf%20of%20Wall%20Street%20%282013%29%20-%20Frame%2004.webp",
    answer: "THE WOLF OF WALL STREET",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1901",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Wolf%20of%20Wall%20Street%20%282013%29%20-%20Frame%2006.webp",
    answer: "THE WOLF OF WALL STREET",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1902",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Wolf%20of%20Wall%20Street%20%282013%29%20-%20Frame%2007.webp",
    answer: "THE WOLF OF WALL STREET",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1903",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Wolf%20of%20Wall%20Street%20%282013%29%20-%20Frame%2008.webp",
    answer: "THE WOLF OF WALL STREET",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1904",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Wolf%20of%20Wall%20Street%20%282013%29%20-%20Frame%2010.webp",
    answer: "THE WOLF OF WALL STREET",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1905",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Wolf%20of%20Wall%20Street%20%282013%29%20-%20Frame%2011.webp",
    answer: "THE WOLF OF WALL STREET",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1906",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/The%20Wolverine%20%282013%29%20-%20Frame%2005.webp",
    answer: "THE WOLVERINE",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1907",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/There%20Will%20Be%20Blood%20%282007%29%20-%20Frame%2011.webp",
    answer: "THERE WILL BE BLOOD",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_1908",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Thiruchitrambalam%20%282022%29%20-%20Frame%2001.webp",
    answer: "THIRUCHITRAMBALAM",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_1909",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Thiruchitrambalam%20%282022%29%20-%20Frame%2002.webp",
    answer: "THIRUCHITRAMBALAM",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_1910",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Thiruchitrambalam%20%282022%29%20-%20Frame%2003.webp",
    answer: "THIRUCHITRAMBALAM",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_1911",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Thor%20%282011%29%20-%20Frame%2004.webp",
    answer: "THOR",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_1912",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Thor%20%282011%29%20-%20Frame%2005.webp",
    answer: "THOR",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_1913",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Thor%20%282011%29%20-%20Frame%2008.webp",
    answer: "THOR",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_1914",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Thor%20-%20Love%20and%20Thunder%20%282022%29%20-%20Frame%2001.webp",
    answer: "THOR - LOVE AND THUNDER",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_1915",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Thor%20-%20Love%20and%20Thunder%20%282022%29%20-%20Frame%2007.webp",
    answer: "THOR - LOVE AND THUNDER",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_1916",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Thor%20-%20Love%20and%20Thunder%20%282022%29%20-%20Frame%2009.webp",
    answer: "THOR - LOVE AND THUNDER",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_1917",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Thor%20-%20Love%20and%20Thunder%20%282022%29%20-%20Frame%2011.webp",
    answer: "THOR - LOVE AND THUNDER",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_1918",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Thor%20-%20Ragnarok%20%282017%29%20-%20Frame%2001.webp",
    answer: "THOR - RAGNAROK",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1919",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Thor%20-%20Ragnarok%20%282017%29%20-%20Frame%2002.webp",
    answer: "THOR - RAGNAROK",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1920",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Thor%20-%20Ragnarok%20%282017%29%20-%20Frame%2003.webp",
    answer: "THOR - RAGNAROK",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1921",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Thor%20-%20Ragnarok%20%282017%29%20-%20Frame%2004.webp",
    answer: "THOR - RAGNAROK",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1922",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Thor%20-%20Ragnarok%20%282017%29%20-%20Frame%2005.webp",
    answer: "THOR - RAGNAROK",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1923",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Thor%20-%20Ragnarok%20%282017%29%20-%20Frame%2006.webp",
    answer: "THOR - RAGNAROK",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1924",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Thor%20-%20Ragnarok%20%282017%29%20-%20Frame%2007.webp",
    answer: "THOR - RAGNAROK",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1925",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Thor%20-%20Ragnarok%20%282017%29%20-%20Frame%2010.webp",
    answer: "THOR - RAGNAROK",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1926",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Thor%20-%20Ragnarok%20%282017%29%20-%20Frame%2011.webp",
    answer: "THOR - RAGNAROK",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1927",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Thor%20-%20The%20Dark%20World%20%282013%29%20-%20Frame%2004.webp",
    answer: "THOR - THE DARK WORLD",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1928",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Thor%20-%20The%20Dark%20World%20%282013%29%20-%20Frame%2011.webp",
    answer: "THOR - THE DARK WORLD",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_1929",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Thudakkam%20%282026%29%20-%20Frame%2001.webp",
    answer: "THUDAKKAM",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1930",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Thudakkam%20%282026%29%20-%20Frame%2002.webp",
    answer: "THUDAKKAM",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1931",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Thudakkam%20%282026%29%20-%20Frame%2003.webp",
    answer: "THUDAKKAM",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1932",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Tiger%203%20%282023%29%20-%20Frame%2001.webp",
    answer: "TIGER 3",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1933",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Tiger%203%20%282023%29%20-%20Frame%2002.webp",
    answer: "TIGER 3",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1934",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Tiger%203%20%282023%29%20-%20Frame%2003.webp",
    answer: "TIGER 3",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1935",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Tillu%20Square%20%282024%29%20-%20Frame%2001.webp",
    answer: "TILLU SQUARE",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_1936",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Tillu%20Square%20%282024%29%20-%20Frame%2002.webp",
    answer: "TILLU SQUARE",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_1937",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Tillu%20Square%20%282024%29%20-%20Frame%2003.webp",
    answer: "TILLU SQUARE",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_1938",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Titanic%20%281997%29%20-%20Frame%2001.webp",
    answer: "TITANIC",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_1939",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Titanic%20%281997%29%20-%20Frame%2002.webp",
    answer: "TITANIC",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_1940",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Titanic%20%281997%29%20-%20Frame%2003.webp",
    answer: "TITANIC",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_1941",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Titanic%20%281997%29%20-%20Frame%2004.webp",
    answer: "TITANIC",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_1942",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Titanic%20%281997%29%20-%20Frame%2005.webp",
    answer: "TITANIC",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_1943",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Titanic%20%281997%29%20-%20Frame%2011.webp",
    answer: "TITANIC",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_1944",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20%282007%29%20-%20Frame%2001.webp",
    answer: "TRANSFORMERS",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_1945",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20%282007%29%20-%20Frame%2003.webp",
    answer: "TRANSFORMERS",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_1946",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20%282007%29%20-%20Frame%2006.webp",
    answer: "TRANSFORMERS",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_1947",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20%282007%29%20-%20Frame%2011.webp",
    answer: "TRANSFORMERS",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_1948",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20Age%20of%20Extinction%20%282014%29%20-%20Frame%2002.webp",
    answer: "TRANSFORMERS - AGE OF EXTINCTION",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1949",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20Age%20of%20Extinction%20%282014%29%20-%20Frame%2003.webp",
    answer: "TRANSFORMERS - AGE OF EXTINCTION",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1950",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20Age%20of%20Extinction%20%282014%29%20-%20Frame%2004.webp",
    answer: "TRANSFORMERS - AGE OF EXTINCTION",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1951",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20Age%20of%20Extinction%20%282014%29%20-%20Frame%2005.webp",
    answer: "TRANSFORMERS - AGE OF EXTINCTION",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1952",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20Age%20of%20Extinction%20%282014%29%20-%20Frame%2006.webp",
    answer: "TRANSFORMERS - AGE OF EXTINCTION",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1953",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20Age%20of%20Extinction%20%282014%29%20-%20Frame%2008.webp",
    answer: "TRANSFORMERS - AGE OF EXTINCTION",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1954",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20Age%20of%20Extinction%20%282014%29%20-%20Frame%2010.webp",
    answer: "TRANSFORMERS - AGE OF EXTINCTION",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1955",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20Age%20of%20Extinction%20%282014%29%20-%20Frame%2011.webp",
    answer: "TRANSFORMERS - AGE OF EXTINCTION",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_1956",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20Dark%20of%20the%20Moon%20%282011%29%20-%20Frame%2001.webp",
    answer: "TRANSFORMERS - DARK OF THE MOON",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_1957",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20Dark%20of%20the%20Moon%20%282011%29%20-%20Frame%2002.webp",
    answer: "TRANSFORMERS - DARK OF THE MOON",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_1958",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20Dark%20of%20the%20Moon%20%282011%29%20-%20Frame%2003.webp",
    answer: "TRANSFORMERS - DARK OF THE MOON",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_1959",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20Dark%20of%20the%20Moon%20%282011%29%20-%20Frame%2004.webp",
    answer: "TRANSFORMERS - DARK OF THE MOON",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_1960",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20Dark%20of%20the%20Moon%20%282011%29%20-%20Frame%2005.webp",
    answer: "TRANSFORMERS - DARK OF THE MOON",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_1961",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20Dark%20of%20the%20Moon%20%282011%29%20-%20Frame%2011.webp",
    answer: "TRANSFORMERS - DARK OF THE MOON",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_1962",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20Revenge%20of%20the%20Fallen%20%282009%29%20-%20Frame%2003.webp",
    answer: "TRANSFORMERS - REVENGE OF THE FALLEN",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_1963",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20Revenge%20of%20the%20Fallen%20%282009%29%20-%20Frame%2004.webp",
    answer: "TRANSFORMERS - REVENGE OF THE FALLEN",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_1964",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20Revenge%20of%20the%20Fallen%20%282009%29%20-%20Frame%2005.webp",
    answer: "TRANSFORMERS - REVENGE OF THE FALLEN",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_1965",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20Revenge%20of%20the%20Fallen%20%282009%29%20-%20Frame%2009.webp",
    answer: "TRANSFORMERS - REVENGE OF THE FALLEN",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_1966",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20Revenge%20of%20the%20Fallen%20%282009%29%20-%20Frame%2010.webp",
    answer: "TRANSFORMERS - REVENGE OF THE FALLEN",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_1967",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20Revenge%20of%20the%20Fallen%20%282009%29%20-%20Frame%2011.webp",
    answer: "TRANSFORMERS - REVENGE OF THE FALLEN",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_1968",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20Rise%20of%20the%20Beasts%20%282023%29%20-%20Frame%2007.webp",
    answer: "TRANSFORMERS - RISE OF THE BEASTS",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1969",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20Rise%20of%20the%20Beasts%20%282023%29%20-%20Frame%2008.webp",
    answer: "TRANSFORMERS - RISE OF THE BEASTS",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1970",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20Rise%20of%20the%20Beasts%20%282023%29%20-%20Frame%2009.webp",
    answer: "TRANSFORMERS - RISE OF THE BEASTS",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_1971",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20The%20Last%20Knight%20%282017%29%20-%20Frame%2001.webp",
    answer: "TRANSFORMERS - THE LAST KNIGHT",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1972",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20The%20Last%20Knight%20%282017%29%20-%20Frame%2002.webp",
    answer: "TRANSFORMERS - THE LAST KNIGHT",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1973",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20The%20Last%20Knight%20%282017%29%20-%20Frame%2003.webp",
    answer: "TRANSFORMERS - THE LAST KNIGHT",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1974",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20The%20Last%20Knight%20%282017%29%20-%20Frame%2004.webp",
    answer: "TRANSFORMERS - THE LAST KNIGHT",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1975",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20The%20Last%20Knight%20%282017%29%20-%20Frame%2005.webp",
    answer: "TRANSFORMERS - THE LAST KNIGHT",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1976",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20The%20Last%20Knight%20%282017%29%20-%20Frame%2006.webp",
    answer: "TRANSFORMERS - THE LAST KNIGHT",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1977",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20The%20Last%20Knight%20%282017%29%20-%20Frame%2007.webp",
    answer: "TRANSFORMERS - THE LAST KNIGHT",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1978",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20The%20Last%20Knight%20%282017%29%20-%20Frame%2008.webp",
    answer: "TRANSFORMERS - THE LAST KNIGHT",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1979",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20The%20Last%20Knight%20%282017%29%20-%20Frame%2010.webp",
    answer: "TRANSFORMERS - THE LAST KNIGHT",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1980",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Transformers%20-%20The%20Last%20Knight%20%282017%29%20-%20Frame%2011.webp",
    answer: "TRANSFORMERS - THE LAST KNIGHT",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_1981",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Tuck%20Jagadish%20%282021%29%20-%20Frame%2001.webp",
    answer: "TUCK JAGADISH",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1982",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Tuck%20Jagadish%20%282021%29%20-%20Frame%2002.webp",
    answer: "TUCK JAGADISH",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1983",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Tuck%20Jagadish%20%282021%29%20-%20Frame%2003.webp",
    answer: "TUCK JAGADISH",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_1984",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Turbo%20%282024%29%20-%20Frame%2001.webp",
    answer: "TURBO",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_1985",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Turbo%20%282024%29%20-%20Frame%2002.webp",
    answer: "TURBO",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_1986",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Turbo%20%282024%29%20-%20Frame%2003.webp",
    answer: "TURBO",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_1987",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Twilight%20%282008%29%20-%20Frame%2001.webp",
    answer: "TWILIGHT",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_1988",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Twilight%20%282008%29%20-%20Frame%2002.webp",
    answer: "TWILIGHT",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_1989",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Twilight%20%282008%29%20-%20Frame%2005.webp",
    answer: "TWILIGHT",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_1990",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Twilight%20%282008%29%20-%20Frame%2006.webp",
    answer: "TWILIGHT",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_1991",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Twilight%20%282008%29%20-%20Frame%2009.webp",
    answer: "TWILIGHT",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_1992",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Twilight%20%282008%29%20-%20Frame%2010.webp",
    answer: "TWILIGHT",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_1993",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ugly%20Story%20%282026%29%20-%20Frame%2001.webp",
    answer: "UGLY STORY",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1994",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ugly%20Story%20%282026%29%20-%20Frame%2002.webp",
    answer: "UGLY STORY",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1995",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Ugly%20Story%20%282026%29%20-%20Frame%2003.webp",
    answer: "UGLY STORY",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1996",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Unmadham%20%282026%29%20-%20Frame%2001.webp",
    answer: "UNMADHAM",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1997",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Unmadham%20%282026%29%20-%20Frame%2002.webp",
    answer: "UNMADHAM",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1998",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Unmadham%20%282026%29%20-%20Frame%2003.webp",
    answer: "UNMADHAM",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_1999",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Varshangalkku%20Shesham%20%282024%29%20-%20Frame%2001.webp",
    answer: "VARSHANGALKKU SHESHAM",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_2000",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Varshangalkku%20Shesham%20%282024%29%20-%20Frame%2002.webp",
    answer: "VARSHANGALKKU SHESHAM",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_2001",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Varshangalkku%20Shesham%20%282024%29%20-%20Frame%2003.webp",
    answer: "VARSHANGALKKU SHESHAM",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_2002",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Venom%20%282018%29%20-%20Frame%2008.webp",
    answer: "VENOM",
    year: "2018",
    tag: "modern"
  },
  {
    id: "f_2003",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Venom%20-%20Let%20There%20Be%20Carnage%20%282021%29%20-%20Frame%2001.webp",
    answer: "VENOM - LET THERE BE CARNAGE",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_2004",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Venom%20-%20Let%20There%20Be%20Carnage%20%282021%29%20-%20Frame%2002.webp",
    answer: "VENOM - LET THERE BE CARNAGE",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_2005",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Venom%20-%20Let%20There%20Be%20Carnage%20%282021%29%20-%20Frame%2004.webp",
    answer: "VENOM - LET THERE BE CARNAGE",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_2006",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Venom%20-%20Let%20There%20Be%20Carnage%20%282021%29%20-%20Frame%2005.webp",
    answer: "VENOM - LET THERE BE CARNAGE",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_2007",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Venom%20-%20Let%20There%20Be%20Carnage%20%282021%29%20-%20Frame%2010.webp",
    answer: "VENOM - LET THERE BE CARNAGE",
    year: "2021",
    tag: "modern"
  },
  {
    id: "f_2008",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Vettaiyan%20%282024%29%20-%20Frame%2001.webp",
    answer: "VETTAIYAN",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_2009",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Vettaiyan%20%282024%29%20-%20Frame%2002.webp",
    answer: "VETTAIYAN",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_2010",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Vettaiyan%20%282024%29%20-%20Frame%2003.webp",
    answer: "VETTAIYAN",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_2011",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Vikrant%20Rona%20%282022%29%20-%20Frame%2001.webp",
    answer: "VIKRANT RONA",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_2012",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Vikrant%20Rona%20%282022%29%20-%20Frame%2002.webp",
    answer: "VIKRANT RONA",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_2013",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Vikrant%20Rona%20%282022%29%20-%20Frame%2003.webp",
    answer: "VIKRANT RONA",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_2014",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Vishwanath%20Sons%20%282026%29%20-%20Frame%2001.webp",
    answer: "VISHWANATH SONS",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_2015",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Vishwanath%20Sons%20%282026%29%20-%20Frame%2002.webp",
    answer: "VISHWANATH SONS",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_2016",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Vishwanath%20Sons%20%282026%29%20-%20Frame%2003.webp",
    answer: "VISHWANATH SONS",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_2017",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Waltair%20Veerayya%20%282023%29%20-%20Frame%2001.webp",
    answer: "WALTAIR VEERAYYA",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_2018",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Waltair%20Veerayya%20%282023%29%20-%20Frame%2002.webp",
    answer: "WALTAIR VEERAYYA",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_2019",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Waltair%20Veerayya%20%282023%29%20-%20Frame%2003.webp",
    answer: "WALTAIR VEERAYYA",
    year: "2023",
    tag: "modern"
  },
  {
    id: "f_2020",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/War%20for%20the%20Planet%20of%20the%20Apes%20%282017%29%20-%20Frame%2005.webp",
    answer: "WAR FOR THE PLANET OF THE APES",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_2021",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/War%20for%20the%20Planet%20of%20the%20Apes%20%282017%29%20-%20Frame%2008.webp",
    answer: "WAR FOR THE PLANET OF THE APES",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_2022",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/War%20for%20the%20Planet%20of%20the%20Apes%20%282017%29%20-%20Frame%2011.webp",
    answer: "WAR FOR THE PLANET OF THE APES",
    year: "2017",
    tag: "modern"
  },
  {
    id: "f_2023",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Warning%202%20%282024%29%20-%20Frame%2001.webp",
    answer: "WARNING 2",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_2024",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Warning%202%20%282024%29%20-%20Frame%2002.webp",
    answer: "WARNING 2",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_2025",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Warning%202%20%282024%29%20-%20Frame%2003.webp",
    answer: "WARNING 2",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_2026",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Welcome%20%282007%29%20-%20Frame%2001.webp",
    answer: "WELCOME",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_2027",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Welcome%20%282007%29%20-%20Frame%2002.webp",
    answer: "WELCOME",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_2028",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Welcome%20%282007%29%20-%20Frame%2003.webp",
    answer: "WELCOME",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_2029",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Welcome%20Back%20%282015%29%20-%20Frame%2001.webp",
    answer: "WELCOME BACK",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_2030",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Welcome%20Back%20%282015%29%20-%20Frame%2002.webp",
    answer: "WELCOME BACK",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_2031",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Welcome%20Back%20%282015%29%20-%20Frame%2003.webp",
    answer: "WELCOME BACK",
    year: "2015",
    tag: "modern"
  },
  {
    id: "f_2032",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Welcome%20to%20the%20Jungle%20%282026%29%20-%20Frame%2001.webp",
    answer: "WELCOME TO THE JUNGLE",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_2033",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Welcome%20to%20the%20Jungle%20%282026%29%20-%20Frame%2002.webp",
    answer: "WELCOME TO THE JUNGLE",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_2034",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Welcome%20to%20the%20Jungle%20%282026%29%20-%20Frame%2003.webp",
    answer: "WELCOME TO THE JUNGLE",
    year: "2026",
    tag: "modern"
  },
  {
    id: "f_2035",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Whiplash%20%282014%29%20-%20Frame%2001.webp",
    answer: "WHIPLASH",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_2036",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Whiplash%20%282014%29%20-%20Frame%2002.webp",
    answer: "WHIPLASH",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_2037",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Whiplash%20%282014%29%20-%20Frame%2003.webp",
    answer: "WHIPLASH",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_2038",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Whiplash%20%282014%29%20-%20Frame%2004.webp",
    answer: "WHIPLASH",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_2039",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Whiplash%20%282014%29%20-%20Frame%2005.webp",
    answer: "WHIPLASH",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_2040",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Whiplash%20%282014%29%20-%20Frame%2006.webp",
    answer: "WHIPLASH",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_2041",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Whiplash%20%282014%29%20-%20Frame%2008.webp",
    answer: "WHIPLASH",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_2042",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Whiplash%20%282014%29%20-%20Frame%2010.webp",
    answer: "WHIPLASH",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_2043",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X-Men%20%282000%29%20-%20Frame%2011.webp",
    answer: "X-MEN",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_2044",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X-Men%20-%20Apocalypse%20%282016%29%20-%20Frame%2001.webp",
    answer: "X-MEN - APOCALYPSE",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_2045",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X-Men%20-%20Apocalypse%20%282016%29%20-%20Frame%2002.webp",
    answer: "X-MEN - APOCALYPSE",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_2046",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X-Men%20-%20Apocalypse%20%282016%29%20-%20Frame%2006.webp",
    answer: "X-MEN - APOCALYPSE",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_2047",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X-Men%20-%20Apocalypse%20%282016%29%20-%20Frame%2007.webp",
    answer: "X-MEN - APOCALYPSE",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_2048",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X-Men%20-%20Apocalypse%20%282016%29%20-%20Frame%2009.webp",
    answer: "X-MEN - APOCALYPSE",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_2049",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X-Men%20-%20Apocalypse%20%282016%29%20-%20Frame%2010.webp",
    answer: "X-MEN - APOCALYPSE",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_2050",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X-Men%20-%20Apocalypse%20%282016%29%20-%20Frame%2011.webp",
    answer: "X-MEN - APOCALYPSE",
    year: "2016",
    tag: "modern"
  },
  {
    id: "f_2051",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X-Men%20-%20Dark%20Phoenix%20%282019%29%20-%20Frame%2011.webp",
    answer: "X-MEN - DARK PHOENIX",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_2052",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X-Men%20-%20Days%20of%20Future%20Past%20%282014%29%20-%20Frame%2002.webp",
    answer: "X-MEN - DAYS OF FUTURE PAST",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_2053",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X-Men%20-%20Days%20of%20Future%20Past%20%282014%29%20-%20Frame%2003.webp",
    answer: "X-MEN - DAYS OF FUTURE PAST",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_2054",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X-Men%20-%20Days%20of%20Future%20Past%20%282014%29%20-%20Frame%2004.webp",
    answer: "X-MEN - DAYS OF FUTURE PAST",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_2055",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X-Men%20-%20Days%20of%20Future%20Past%20%282014%29%20-%20Frame%2005.webp",
    answer: "X-MEN - DAYS OF FUTURE PAST",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_2056",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X-Men%20-%20Days%20of%20Future%20Past%20%282014%29%20-%20Frame%2007.webp",
    answer: "X-MEN - DAYS OF FUTURE PAST",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_2057",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X-Men%20-%20Days%20of%20Future%20Past%20%282014%29%20-%20Frame%2008.webp",
    answer: "X-MEN - DAYS OF FUTURE PAST",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_2058",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X-Men%20-%20Days%20of%20Future%20Past%20%282014%29%20-%20Frame%2009.webp",
    answer: "X-MEN - DAYS OF FUTURE PAST",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_2059",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X-Men%20-%20First%20Class%20%282011%29%20-%20Frame%2005.webp",
    answer: "X-MEN - FIRST CLASS",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_2060",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X-Men%20-%20First%20Class%20%282011%29%20-%20Frame%2011.webp",
    answer: "X-MEN - FIRST CLASS",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_2061",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X-Men%20-%20The%20Last%20Stand%20%282006%29%20-%20Frame%2002.webp",
    answer: "X-MEN - THE LAST STAND",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_2062",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X-Men%20-%20The%20Last%20Stand%20%282006%29%20-%20Frame%2003.webp",
    answer: "X-MEN - THE LAST STAND",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_2063",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X-Men%20-%20The%20Last%20Stand%20%282006%29%20-%20Frame%2004.webp",
    answer: "X-MEN - THE LAST STAND",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_2064",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X-Men%20-%20The%20Last%20Stand%20%282006%29%20-%20Frame%2006.webp",
    answer: "X-MEN - THE LAST STAND",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_2065",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X-Men%20-%20The%20Last%20Stand%20%282006%29%20-%20Frame%2007.webp",
    answer: "X-MEN - THE LAST STAND",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_2066",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X-Men%20-%20The%20Last%20Stand%20%282006%29%20-%20Frame%2008.webp",
    answer: "X-MEN - THE LAST STAND",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_2067",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X-Men%20-%20The%20Last%20Stand%20%282006%29%20-%20Frame%2010.webp",
    answer: "X-MEN - THE LAST STAND",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_2068",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X2%20-%20X-Men%20United%20%282003%29%20-%20Frame%2001.webp",
    answer: "X2 - X-MEN UNITED",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_2069",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X2%20-%20X-Men%20United%20%282003%29%20-%20Frame%2003.webp",
    answer: "X2 - X-MEN UNITED",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_2070",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X2%20-%20X-Men%20United%20%282003%29%20-%20Frame%2005.webp",
    answer: "X2 - X-MEN UNITED",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_2071",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X2%20-%20X-Men%20United%20%282003%29%20-%20Frame%2006.webp",
    answer: "X2 - X-MEN UNITED",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_2072",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X2%20-%20X-Men%20United%20%282003%29%20-%20Frame%2007.webp",
    answer: "X2 - X-MEN UNITED",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_2073",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X2%20-%20X-Men%20United%20%282003%29%20-%20Frame%2008.webp",
    answer: "X2 - X-MEN UNITED",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_2074",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/X2%20-%20X-Men%20United%20%282003%29%20-%20Frame%2010.webp",
    answer: "X2 - X-MEN UNITED",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_2075",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Yaariyan%20%282014%29%20-%20Frame%2001.webp",
    answer: "YAARIYAN",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_2076",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Yaariyan%20%282014%29%20-%20Frame%2002.webp",
    answer: "YAARIYAN",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_2077",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Yaariyan%20%282014%29%20-%20Frame%2003.webp",
    answer: "YAARIYAN",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_2078",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Zombivli%20%282022%29%20-%20Frame%2001.webp",
    answer: "ZOMBIVLI",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_2079",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Zombivli%20%282022%29%20-%20Frame%2002.webp",
    answer: "ZOMBIVLI",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_2080",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/Zombivli%20%282022%29%20-%20Frame%2003.webp",
    answer: "ZOMBIVLI",
    year: "2022",
    tag: "modern"
  },
  {
    id: "f_2081",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/iNDiAN%20%281996%29%20-%20Frame%2001.webp",
    answer: "INDIAN",
    year: "1996",
    tag: "classic"
  },
  {
    id: "f_2082",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/iNDiAN%20%281996%29%20-%20Frame%2002.webp",
    answer: "INDIAN",
    year: "1996",
    tag: "classic"
  },
  {
    id: "f_2083",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/iNDiAN%20%281996%29%20-%20Frame%2003.webp",
    answer: "INDIAN",
    year: "1996",
    tag: "classic"
  },
  {
    id: "f_2084",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/iNDiAN%202%20%282024%29%20-%20Frame%2001.webp",
    answer: "INDIAN 2",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_2085",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/iNDiAN%202%20%282024%29%20-%20Frame%2002.webp",
    answer: "INDIAN 2",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_2086",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/iNDiAN%202%20%282024%29%20-%20Frame%2003.webp",
    answer: "INDIAN 2",
    year: "2024",
    tag: "modern"
  },
  {
    id: "f_2087",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/iSmart%20Shankar%20%282019%29%20-%20Frame%2001.webp",
    answer: "ISMART SHANKAR",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_2088",
    category: "frames",
    type: "image",
    content: "/GUESSTHEFRAME/All_Movie_Frames/iSmart%20Shankar%20%282019%29%20-%20Frame%2002.webp",
    answer: "ISMART SHANKAR",
    year: "2019",
    tag: "modern"
  },
  {
    id: "f_2089",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1792784622/scoopcast_frames/Round_Midnight_1986.jpg",
    answer: "ROUND MIDNIGHT",
    year: "1986",
    tag: "classic"
  },
  {
    id: "f_2090",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1792953672/scoopcast_frames/Project_Power_2020.jpg",
    answer: "PROJECT POWER",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_2091",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598940/scoopcast_frames/Killers_of_the_Flower_Moon_2023.jpg",
    answer: "KILLERS OF THE FLOWER MOON",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2092",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598115/scoopcast_frames/Shadow_2018.jpg",
    answer: "SHADOW",
    year: "2018",
    tag: "classic"
  },
  {
    id: "f_2093",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1793071358/scoopcast_frames/Return_Of_The_Jedi_1983.jpg",
    answer: "RETURN OF THE JEDI",
    year: "1983",
    tag: "classic"
  },
  {
    id: "f_2094",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1793109151/scoopcast_frames/Sinners_2025.jpg",
    answer: "SINNERS",
    year: "2025",
    tag: "new"
  },
  {
    id: "f_2095",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1793285623/scoopcast_frames/Napoleon_2023_2023.jpg",
    answer: "NAPOLEON (2023)",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2096",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1793306872/scoopcast_frames/Birds_of_Paradise_2021.jpg",
    answer: "BIRDS OF PARADISE",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2097",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589076/scoopcast_frames/Canoa_A_Shameful_Memory_1976.jpg",
    answer: "CANOA: A SHAMEFUL MEMORY",
    year: "1976",
    tag: "classic"
  },
  {
    id: "f_2098",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1793371531/scoopcast_frames/The_Wonder_2022.jpg",
    answer: "THE WONDER",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2099",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599368/scoopcast_frames/Three_Colours_Red_1994.jpg",
    answer: "THREE COLOURS: RED",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_2100",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598355/scoopcast_frames/Asteroid_City_2023.jpg",
    answer: "ASTEROID CITY",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2101",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1793475606/scoopcast_frames/Fast_Company_1979.jpg",
    answer: "FAST COMPANY",
    year: "1979",
    tag: "classic"
  },
  {
    id: "f_2102",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1793766311/scoopcast_frames/Priscilla_2023.jpg",
    answer: "PRISCILLA",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2103",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1793828470/scoopcast_frames/Petite_Maman_2021.jpg",
    answer: "PETITE MAMAN",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2104",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589184/scoopcast_frames/The_World_of_Kanako_2014.jpg",
    answer: "THE WORLD OF KANAKO",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_2105",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1793979240/scoopcast_frames/Billion_Dollar_Brain_1967.jpg",
    answer: "BILLION DOLLAR BRAIN",
    year: "1967",
    tag: "classic"
  },
  {
    id: "f_2106",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794062318/scoopcast_frames/Thunderball_1965.jpg",
    answer: "THUNDERBALL",
    year: "1965",
    tag: "classic"
  },
  {
    id: "f_2107",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794109931/scoopcast_frames/The_Batman_2022.jpg",
    answer: "THE BATMAN",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2108",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794109931/scoopcast_frames/The_Suicide_Squad_2021.jpg",
    answer: "THE SUICIDE SQUAD",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2109",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794109931/scoopcast_frames/Dune_Part_2_2021.jpg",
    answer: "DUNE: PART 2",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2110",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589484/scoopcast_frames/God_Told_Me_To_1976.jpg",
    answer: "GOD TOLD ME TO",
    year: "1976",
    tag: "classic"
  },
  {
    id: "f_2111",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794109935/scoopcast_frames/The_Day_of_the_Locust_1975.jpg",
    answer: "THE DAY OF THE LOCUST",
    year: "1975",
    tag: "classic"
  },
  {
    id: "f_2112",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597701/scoopcast_frames/The_Girl_Who_Leapt_Through_Time_2006.jpg",
    answer: "THE GIRL WHO LEAPT THROUGH TIME",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_2113",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794109938/scoopcast_frames/Bend_of_the_River_1952.jpg",
    answer: "BEND OF THE RIVER",
    year: "1952",
    tag: "classic"
  },
  {
    id: "f_2114",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794109941/scoopcast_frames/Oxygen_2021.jpg",
    answer: "OXYGEN",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2115",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598522/scoopcast_frames/Hellbender_2021.jpg",
    answer: "HELLBENDER",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2116",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794109946/scoopcast_frames/Ichi_The_Killer_2001.jpg",
    answer: "ICHI THE KILLER",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_2117",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794109946/scoopcast_frames/Spider_Man_Across_the_Spider_Verse_2023.jpg",
    answer: "SPIDER-MAN: ACROSS THE SPIDER-VERSE",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2118",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598758/scoopcast_frames/My_First_Summer_2020.jpg",
    answer: "MY FIRST SUMMER",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_2119",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794109952/scoopcast_frames/The_Power_of_the_Dog_2021.jpg",
    answer: "THE POWER OF THE DOG",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2120",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589260/scoopcast_frames/Serie_Noire_1979.jpg",
    answer: "SERIE NOIRE",
    year: "1979",
    tag: "classic"
  },
  {
    id: "f_2121",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794109954/scoopcast_frames/Women_Talking_2022.jpg",
    answer: "WOMEN TALKING",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2122",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794109955/scoopcast_frames/Peppermint_Candy_1999.jpg",
    answer: "PEPPERMINT CANDY",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_2123",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598661/scoopcast_frames/Chopper_2000.jpg",
    answer: "CHOPPER",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_2124",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597814/scoopcast_frames/The_Mercenary_1968.jpg",
    answer: "THE MERCENARY",
    year: "1968",
    tag: "classic"
  },
  {
    id: "f_2125",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794109959/scoopcast_frames/Believer_2018.jpg",
    answer: "BELIEVER",
    year: "2018",
    tag: "classic"
  },
  {
    id: "f_2126",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598521/scoopcast_frames/Woman_in_the_Dunes_1964.jpg",
    answer: "WOMAN IN THE DUNES",
    year: "1964",
    tag: "classic"
  },
  {
    id: "f_2127",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598050/scoopcast_frames/Society_1989.jpg",
    answer: "SOCIETY",
    year: "1989",
    tag: "classic"
  },
  {
    id: "f_2128",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794109965/scoopcast_frames/Insomnia_1997_1997.jpg",
    answer: "INSOMNIA (1997)",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_2129",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598223/scoopcast_frames/Some_Kind_Of_Heaven_2020.jpg",
    answer: "SOME KIND OF HEAVEN",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_2130",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794109968/scoopcast_frames/My_Animal_2023.jpg",
    answer: "MY ANIMAL",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2131",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794109969/scoopcast_frames/Diary_of_a_Mad_Housewife_1970.jpg",
    answer: "DIARY OF A MAD HOUSEWIFE",
    year: "1970",
    tag: "classic"
  },
  {
    id: "f_2132",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794109969/scoopcast_frames/The_Cranes_Are_Flying_1957.jpg",
    answer: "THE CRANES ARE FLYING",
    year: "1957",
    tag: "classic"
  },
  {
    id: "f_2133",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598816/scoopcast_frames/Quadrophenia_1979.jpg",
    answer: "QUADROPHENIA",
    year: "1979",
    tag: "classic"
  },
  {
    id: "f_2134",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794109974/scoopcast_frames/Octopussy_1983.jpg",
    answer: "OCTOPUSSY",
    year: "1983",
    tag: "classic"
  },
  {
    id: "f_2135",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598999/scoopcast_frames/Kate_2021.jpg",
    answer: "KATE",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2136",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794109977/scoopcast_frames/Illang_The_Wolf_Brigade_2018.jpg",
    answer: "ILLANG: THE WOLF BRIGADE",
    year: "2018",
    tag: "classic"
  },
  {
    id: "f_2137",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794109978/scoopcast_frames/The_Big_Combo_1955.jpg",
    answer: "THE BIG COMBO",
    year: "1955",
    tag: "classic"
  },
  {
    id: "f_2138",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794109978/scoopcast_frames/The_Sun_In_A_Net_1963.jpg",
    answer: "THE SUN IN A NET",
    year: "1963",
    tag: "classic"
  },
  {
    id: "f_2139",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790587770/scoopcast_frames/The_Popes_Exorcist_2023.jpg",
    answer: "THE POPE'S EXORCIST",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2140",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794109982/scoopcast_frames/Memoria_2021.jpg",
    answer: "MEMORIA",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2141",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794109983/scoopcast_frames/Settlers_2021.jpg",
    answer: "SETTLERS",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2142",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794109984/scoopcast_frames/Encounter_of_the_Spooky_Kind_1980.jpg",
    answer: "ENCOUNTER OF THE SPOOKY KIND",
    year: "1980",
    tag: "classic"
  },
  {
    id: "f_2143",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589316/scoopcast_frames/Grave_of_the_Fireflies_1988.jpg",
    answer: "GRAVE OF THE FIREFLIES",
    year: "1988",
    tag: "classic"
  },
  {
    id: "f_2144",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794109985/scoopcast_frames/Ferrari_2023.jpg",
    answer: "FERRARI",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2145",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794109990/scoopcast_frames/Once_Within_A_Time_2022.jpg",
    answer: "ONCE WITHIN A TIME",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2146",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597583/scoopcast_frames/Hit_Man_2023.jpg",
    answer: "HIT MAN",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2147",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597739/scoopcast_frames/More_Than_Ever_2022.jpg",
    answer: "MORE THAN EVER",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2148",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589411/scoopcast_frames/Sidonie_in_Japan_2023.jpg",
    answer: "SIDONIE IN JAPAN",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2149",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794109992/scoopcast_frames/StageFright_1987.jpg",
    answer: "STAGEFRIGHT",
    year: "1987",
    tag: "classic"
  },
  {
    id: "f_2150",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598125/scoopcast_frames/To_Be_or_Not_To_Be_1942.jpg",
    answer: "TO BE OR NOT TO BE",
    year: "1942",
    tag: "classic"
  },
  {
    id: "f_2151",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598424/scoopcast_frames/Prisoners_of_the_Ghostland_2021.jpg",
    answer: "PRISONERS OF THE GHOSTLAND",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2152",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589322/scoopcast_frames/Triangle_of_Sadness_2022.jpg",
    answer: "TRIANGLE OF SADNESS",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2153",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794109995/scoopcast_frames/At_Eternitys_Gate_2018.jpg",
    answer: "AT ETERNITY'S GATE",
    year: "2018",
    tag: "classic"
  },
  {
    id: "f_2154",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597570/scoopcast_frames/The_Seven_Year_Itch_1955.jpg",
    answer: "THE SEVEN YEAR ITCH",
    year: "1955",
    tag: "classic"
  },
  {
    id: "f_2155",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790587828/scoopcast_frames/Bunny_Lake_Is_Missing_1965.jpg",
    answer: "BUNNY LAKE IS MISSING",
    year: "1965",
    tag: "classic"
  },
  {
    id: "f_2156",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794109998/scoopcast_frames/Shoot_Em_Up_2007.jpg",
    answer: "SHOOT 'EM UP",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_2157",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794109999/scoopcast_frames/The_Gift_2015.jpg",
    answer: "THE GIFT",
    year: "2015",
    tag: "classic"
  },
  {
    id: "f_2158",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794109999/scoopcast_frames/The_Apartment_1960.jpg",
    answer: "THE APARTMENT",
    year: "1960",
    tag: "classic"
  },
  {
    id: "f_2159",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110001/scoopcast_frames/Fiddler_On_The_Roof_1971.jpg",
    answer: "FIDDLER ON THE ROOF",
    year: "1971",
    tag: "classic"
  },
  {
    id: "f_2160",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597887/scoopcast_frames/The_Zone_Of_Interest_2023.jpg",
    answer: "THE ZONE OF INTEREST",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2161",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110004/scoopcast_frames/The_War_of_the_Worlds_1953_1953.jpg",
    answer: "THE WAR OF THE WORLDS (1953)",
    year: "1953",
    tag: "classic"
  },
  {
    id: "f_2162",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598283/scoopcast_frames/I_Wanna_Hold_Your_Hand_1978.jpg",
    answer: "I WANNA HOLD YOUR HAND",
    year: "1978",
    tag: "classic"
  },
  {
    id: "f_2163",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110007/scoopcast_frames/The_Mountain_1956_1956.jpg",
    answer: "THE MOUNTAIN (1956)",
    year: "1956",
    tag: "classic"
  },
  {
    id: "f_2164",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598116/scoopcast_frames/Litan_1982.jpg",
    answer: "LITAN",
    year: "1982",
    tag: "classic"
  },
  {
    id: "f_2165",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110009/scoopcast_frames/Die_Hard_with_a_Vengeance_1995.jpg",
    answer: "DIE HARD WITH A VENGEANCE",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_2166",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110011/scoopcast_frames/In_The_Earth_2021.jpg",
    answer: "IN THE EARTH",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2167",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110011/scoopcast_frames/Mon_Crime_2023.jpg",
    answer: "MON CRIME",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2168",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110011/scoopcast_frames/The_Lost_Boys_1987.jpg",
    answer: "THE LOST BOYS",
    year: "1987",
    tag: "classic"
  },
  {
    id: "f_2169",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588285/scoopcast_frames/Sleeping_Beauty_1959_2022.jpg",
    answer: "SLEEPING BEAUTY (1959)",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2170",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598580/scoopcast_frames/Universal_Soldier_The_Return_1999.jpg",
    answer: "UNIVERSAL SOLDIER: THE RETURN",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_2171",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790587630/scoopcast_frames/Corsage_2022.jpg",
    answer: "CORSAGE",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2172",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598513/scoopcast_frames/Return_To_Seoul_2022.jpg",
    answer: "RETURN TO SEOUL",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2173",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110020/scoopcast_frames/Last_Night_1998.jpg",
    answer: "LAST NIGHT",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_2174",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110022/scoopcast_frames/Moonstruck_1987.jpg",
    answer: "MOONSTRUCK",
    year: "1987",
    tag: "classic"
  },
  {
    id: "f_2175",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110023/scoopcast_frames/Thesis_1996.jpg",
    answer: "THESIS",
    year: "1996",
    tag: "classic"
  },
  {
    id: "f_2176",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110024/scoopcast_frames/The_Lodge_2019.jpg",
    answer: "THE LODGE",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_2177",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110026/scoopcast_frames/When_You_Finish_Saving_The_World_2022.jpg",
    answer: "WHEN YOU FINISH SAVING THE WORLD",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2178",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598161/scoopcast_frames/Fire_In_The_Sky_1993.jpg",
    answer: "FIRE IN THE SKY",
    year: "1993",
    tag: "classic"
  },
  {
    id: "f_2179",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110031/scoopcast_frames/Suzume_2022.jpg",
    answer: "SUZUME",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2180",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790587826/scoopcast_frames/Lord_of_War_2005.jpg",
    answer: "LORD OF WAR",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_2181",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110033/scoopcast_frames/The_Prince_of_Tides_1991.jpg",
    answer: "THE PRINCE OF TIDES",
    year: "1991",
    tag: "classic"
  },
  {
    id: "f_2182",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110036/scoopcast_frames/Bugonia_2025.jpg",
    answer: "BUGONIA",
    year: "2025",
    tag: "new"
  },
  {
    id: "f_2183",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599078/scoopcast_frames/Licence_to_Kill_1989.jpg",
    answer: "LICENCE TO KILL",
    year: "1989",
    tag: "classic"
  },
  {
    id: "f_2184",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597358/scoopcast_frames/Sibyl_2019.jpg",
    answer: "SIBYL",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_2185",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597749/scoopcast_frames/Atlantics_2019.jpg",
    answer: "ATLANTICS",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_2186",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598657/scoopcast_frames/Help_2021.jpg",
    answer: "HELP",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2187",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598763/scoopcast_frames/The_Life_of_Chuck_2024.jpg",
    answer: "THE LIFE OF CHUCK",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2188",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110043/scoopcast_frames/The_Scent_of_Green_Papaya_1993.jpg",
    answer: "THE SCENT OF GREEN PAPAYA",
    year: "1993",
    tag: "classic"
  },
  {
    id: "f_2189",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597644/scoopcast_frames/Investigation_of_a_Citizen_Above_Suspicion_1970.jpg",
    answer: "INVESTIGATION OF A CITIZEN ABOVE SUSPICION",
    year: "1970",
    tag: "classic"
  },
  {
    id: "f_2190",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110046/scoopcast_frames/Old_2021.jpg",
    answer: "OLD",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2191",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110047/scoopcast_frames/From_Russia_With_Love_1963.jpg",
    answer: "FROM RUSSIA WITH LOVE",
    year: "1963",
    tag: "classic"
  },
  {
    id: "f_2192",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597766/scoopcast_frames/Bad_Day_At_Black_Rock_1955.jpg",
    answer: "BAD DAY AT BLACK ROCK",
    year: "1955",
    tag: "classic"
  },
  {
    id: "f_2193",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110048/scoopcast_frames/La_Abuela_2021.jpg",
    answer: "LA ABUELA",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2194",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597582/scoopcast_frames/A_Touch_of_Zen_1971.jpg",
    answer: "A TOUCH OF ZEN",
    year: "1971",
    tag: "classic"
  },
  {
    id: "f_2195",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598474/scoopcast_frames/Rye_Lane_2023.jpg",
    answer: "RYE LANE",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2196",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110051/scoopcast_frames/Shane_1953.jpg",
    answer: "SHANE",
    year: "1953",
    tag: "classic"
  },
  {
    id: "f_2197",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110052/scoopcast_frames/Peggy_Sue_Got_Married_1986.jpg",
    answer: "PEGGY SUE GOT MARRIED",
    year: "1986",
    tag: "classic"
  },
  {
    id: "f_2198",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589439/scoopcast_frames/RMN_2022.jpg",
    answer: "R.M.N.",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2199",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110053/scoopcast_frames/Fr%C3%A9waka_2024.jpg",
    answer: "FRÉWAKA",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2200",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110054/scoopcast_frames/Challengers_2024.jpg",
    answer: "CHALLENGERS",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2201",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110056/scoopcast_frames/Falcon_Lake_2022.jpg",
    answer: "FALCON LAKE",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2202",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599015/scoopcast_frames/Mark_of_the_Vampire_1935.jpg",
    answer: "MARK OF THE VAMPIRE",
    year: "1935",
    tag: "classic"
  },
  {
    id: "f_2203",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597394/scoopcast_frames/Arabian_Nights_1974.jpg",
    answer: "ARABIAN NIGHTS",
    year: "1974",
    tag: "classic"
  },
  {
    id: "f_2204",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589237/scoopcast_frames/Tomorrow_Never_Dies_1997.jpg",
    answer: "TOMORROW NEVER DIES",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_2205",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110058/scoopcast_frames/The_Adventures_of_Buckaroo_Banzai_Across_the_8th_Dimension_1984.jpg",
    answer: "THE ADVENTURES OF BUCKAROO BANZAI ACROSS THE 8TH DIMENSION",
    year: "1984",
    tag: "classic"
  },
  {
    id: "f_2206",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589422/scoopcast_frames/The_Legend_of_the_7_Golden_Vampires_1974.jpg",
    answer: "THE LEGEND OF THE 7 GOLDEN VAMPIRES",
    year: "1974",
    tag: "classic"
  },
  {
    id: "f_2207",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110059/scoopcast_frames/Halloween_II_1981_1981.jpg",
    answer: "HALLOWEEN II (1981)",
    year: "1981",
    tag: "classic"
  },
  {
    id: "f_2208",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598419/scoopcast_frames/The_White_Tiger_2021.jpg",
    answer: "THE WHITE TIGER",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2209",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598221/scoopcast_frames/To_Leslie_2022.jpg",
    answer: "TO LESLIE",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2210",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598354/scoopcast_frames/La_Verite_1960.jpg",
    answer: "LA VERITE",
    year: "1960",
    tag: "classic"
  },
  {
    id: "f_2211",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110066/scoopcast_frames/Bait_2019.jpg",
    answer: "BAIT",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_2212",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598837/scoopcast_frames/Le_Corbeau_1943.jpg",
    answer: "LE CORBEAU",
    year: "1943",
    tag: "classic"
  },
  {
    id: "f_2213",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110069/scoopcast_frames/An_Angel_At_My_Table_1990.jpg",
    answer: "AN ANGEL AT MY TABLE",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_2214",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588253/scoopcast_frames/The_Dead_Dont_Hurt_2023.jpg",
    answer: "THE DEAD DON'T HURT",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2215",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110073/scoopcast_frames/Critters_1986.jpg",
    answer: "CRITTERS",
    year: "1986",
    tag: "classic"
  },
  {
    id: "f_2216",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599049/scoopcast_frames/The_Souvenir_Part_II_2021.jpg",
    answer: "THE SOUVENIR: PART II",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2217",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110074/scoopcast_frames/The_Man_With_the_Golden_Gun_1974.jpg",
    answer: "THE MAN WITH THE GOLDEN GUN",
    year: "1974",
    tag: "classic"
  },
  {
    id: "f_2218",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110075/scoopcast_frames/The_Rocketeer_1991.jpg",
    answer: "THE ROCKETEER",
    year: "1991",
    tag: "classic"
  },
  {
    id: "f_2219",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597460/scoopcast_frames/Like_Someone_In_Love_2012.jpg",
    answer: "LIKE SOMEONE IN LOVE",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_2220",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110078/scoopcast_frames/Landscape_With_Invisible_Hand_2023.jpg",
    answer: "LANDSCAPE WITH INVISIBLE HAND",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2221",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110079/scoopcast_frames/At_Midnight_Ill_Take_Your_Soul_1964.jpg",
    answer: "AT MIDNIGHT I'LL TAKE YOUR SOUL",
    year: "1964",
    tag: "classic"
  },
  {
    id: "f_2222",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598713/scoopcast_frames/Dracula_2025_Jude_2025.jpg",
    answer: "DRACULA (2025) (JUDE)",
    year: "2025",
    tag: "new"
  },
  {
    id: "f_2223",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110081/scoopcast_frames/A_View_to_a_Kill_1985.jpg",
    answer: "A VIEW TO A KILL",
    year: "1985",
    tag: "classic"
  },
  {
    id: "f_2224",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597990/scoopcast_frames/Wrong_Move_1975.jpg",
    answer: "WRONG MOVE",
    year: "1975",
    tag: "classic"
  },
  {
    id: "f_2225",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110084/scoopcast_frames/Goodnight_Mommy_2022_2022.jpg",
    answer: "GOODNIGHT MOMMY (2022)",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2226",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110084/scoopcast_frames/Bringing_Up_Baby_1938.jpg",
    answer: "BRINGING UP BABY",
    year: "1938",
    tag: "classic"
  },
  {
    id: "f_2227",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588244/scoopcast_frames/A_Better_Tomorrow_1986.jpg",
    answer: "A BETTER TOMORROW",
    year: "1986",
    tag: "classic"
  },
  {
    id: "f_2228",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589304/scoopcast_frames/A_Confucian_Confusion_1994.jpg",
    answer: "A CONFUCIAN CONFUSION",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_2229",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599003/scoopcast_frames/Beasts_Clawing_At_Straws_2020.jpg",
    answer: "BEASTS CLAWING AT STRAWS",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_2230",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598053/scoopcast_frames/Lord_of_Misrule_2023.jpg",
    answer: "LORD OF MISRULE",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2231",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598180/scoopcast_frames/The_End_We_Start_From_2023.jpg",
    answer: "THE END WE START FROM",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2232",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598949/scoopcast_frames/Young_and_Beautiful_2013.jpg",
    answer: "YOUNG & BEAUTIFUL",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_2233",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110092/scoopcast_frames/Immaculate_2024.jpg",
    answer: "IMMACULATE",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2234",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110095/scoopcast_frames/His_House_2020.jpg",
    answer: "HIS HOUSE",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_2235",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598225/scoopcast_frames/Double_Blind_2023.jpg",
    answer: "DOUBLE BLIND",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2236",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110099/scoopcast_frames/Suicide_Club_2001.jpg",
    answer: "SUICIDE CLUB",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_2237",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110099/scoopcast_frames/The_Call_2020.jpg",
    answer: "THE CALL",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_2238",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598647/scoopcast_frames/Phantom_of_the_Opera_1943_1943.jpg",
    answer: "PHANTOM OF THE OPERA (1943)",
    year: "1943",
    tag: "classic"
  },
  {
    id: "f_2239",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110100/scoopcast_frames/Hiroshima_Mon_Amour_1959.jpg",
    answer: "HIROSHIMA MON AMOUR",
    year: "1959",
    tag: "classic"
  },
  {
    id: "f_2240",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598234/scoopcast_frames/The_Royal_Hotel_2023.jpg",
    answer: "THE ROYAL HOTEL",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2241",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110105/scoopcast_frames/Origin_2023.jpg",
    answer: "ORIGIN",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2242",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599066/scoopcast_frames/Vigilante_1982.jpg",
    answer: "VIGILANTE",
    year: "1982",
    tag: "classic"
  },
  {
    id: "f_2243",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110106/scoopcast_frames/The_Toxic_Avenger_2023.jpg",
    answer: "THE TOXIC AVENGER",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2244",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110107/scoopcast_frames/Evil_Dead_Rise_2023.jpg",
    answer: "EVIL DEAD RISE",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2245",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110110/scoopcast_frames/Norwegian_Wood_2010.jpg",
    answer: "NORWEGIAN WOOD",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_2246",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588252/scoopcast_frames/Army_of_Darkness_1992.jpg",
    answer: "ARMY OF DARKNESS",
    year: "1992",
    tag: "classic"
  },
  {
    id: "f_2247",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589437/scoopcast_frames/Red_River_1948.jpg",
    answer: "RED RIVER",
    year: "1948",
    tag: "classic"
  },
  {
    id: "f_2248",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110111/scoopcast_frames/One_Fine_Morning_2022.jpg",
    answer: "ONE FINE MORNING",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2249",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110112/scoopcast_frames/Prey_2022.jpg",
    answer: "PREY",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2250",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597690/scoopcast_frames/Beverly_Hills_Cop_II_1987.jpg",
    answer: "BEVERLY HILLS COP II",
    year: "1987",
    tag: "classic"
  },
  {
    id: "f_2251",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110115/scoopcast_frames/They_Cloned_Tyrone_2023.jpg",
    answer: "THEY CLONED TYRONE",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2252",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110115/scoopcast_frames/Space_is_the_Place_1974.jpg",
    answer: "SPACE IS THE PLACE",
    year: "1974",
    tag: "classic"
  },
  {
    id: "f_2253",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110116/scoopcast_frames/Sniper_GRIT_2023.jpg",
    answer: "SNIPER: G.R.I.T.",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2254",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597619/scoopcast_frames/T_Blockers_2023.jpg",
    answer: "T BLOCKERS",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2255",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598279/scoopcast_frames/In_The_Heat_Of_The_Night_1967.jpg",
    answer: "IN THE HEAT OF THE NIGHT",
    year: "1967",
    tag: "classic"
  },
  {
    id: "f_2256",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110119/scoopcast_frames/Meet_Me_In_St_Louis_1944.jpg",
    answer: "MEET ME IN ST. LOUIS",
    year: "1944",
    tag: "classic"
  },
  {
    id: "f_2257",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598709/scoopcast_frames/Joker_Folie_%C3%A0_Deux_2024.jpg",
    answer: "JOKER: FOLIE À DEUX",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2258",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110121/scoopcast_frames/EO_2022.jpg",
    answer: "EO",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2259",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110122/scoopcast_frames/On_The_Beach_At_Night_Alone_2017.jpg",
    answer: "ON THE BEACH AT NIGHT ALONE",
    year: "2017",
    tag: "classic"
  },
  {
    id: "f_2260",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110124/scoopcast_frames/Matchstick_Men_2003.jpg",
    answer: "MATCHSTICK MEN",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_2261",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110124/scoopcast_frames/A_Woman_Kills_1968.jpg",
    answer: "A WOMAN KILLS",
    year: "1968",
    tag: "classic"
  },
  {
    id: "f_2262",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110125/scoopcast_frames/Flash_Gordon_1980.jpg",
    answer: "FLASH GORDON",
    year: "1980",
    tag: "classic"
  },
  {
    id: "f_2263",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598524/scoopcast_frames/Frankenhooker_1990.jpg",
    answer: "FRANKENHOOKER",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_2264",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597801/scoopcast_frames/Fat_Girl_2001.jpg",
    answer: "FAT GIRL",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_2265",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598172/scoopcast_frames/Kundun_1997.jpg",
    answer: "KUNDUN",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_2266",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110131/scoopcast_frames/Whispering_Corridors_1998.jpg",
    answer: "WHISPERING CORRIDORS",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_2267",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110133/scoopcast_frames/News_of_the_World_2020.jpg",
    answer: "NEWS OF THE WORLD",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_2268",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110133/scoopcast_frames/Dog_Soldiers_2002.jpg",
    answer: "DOG SOLDIERS",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_2269",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589308/scoopcast_frames/Thelma_and_Louise_1991.jpg",
    answer: "THELMA & LOUISE",
    year: "1991",
    tag: "classic"
  },
  {
    id: "f_2270",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110142/scoopcast_frames/Rosalie_2023.jpg",
    answer: "ROSALIE",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2271",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110143/scoopcast_frames/The_Tragedy_of_Macbeth_2021.jpg",
    answer: "THE TRAGEDY OF MACBETH",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2272",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110146/scoopcast_frames/Happening_2021.jpg",
    answer: "HAPPENING",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2273",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110147/scoopcast_frames/Mona_Lisa_and_the_Blood_Moon_2021.jpg",
    answer: "MONA LISA AND THE BLOOD MOON",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2274",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597451/scoopcast_frames/The_Woman_Who_Ran_2020.jpg",
    answer: "THE WOMAN WHO RAN",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_2275",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597771/scoopcast_frames/Afire_2023.jpg",
    answer: "AFIRE",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2276",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589142/scoopcast_frames/Babel_2006.jpg",
    answer: "BABEL",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_2277",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597935/scoopcast_frames/Poor_Things_2023.jpg",
    answer: "POOR THINGS",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2278",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110157/scoopcast_frames/Irma_La_Douce_1963.jpg",
    answer: "IRMA LA DOUCE",
    year: "1963",
    tag: "classic"
  },
  {
    id: "f_2279",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110158/scoopcast_frames/The_Misfits_1961.jpg",
    answer: "THE MISFITS",
    year: "1961",
    tag: "classic"
  },
  {
    id: "f_2280",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110158/scoopcast_frames/Kneecap_2024.jpg",
    answer: "KNEECAP",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2281",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110161/scoopcast_frames/Faust_1994_1994.jpg",
    answer: "FAUST (1994)",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_2282",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110163/scoopcast_frames/The_Suspicious_Death_of_a_Minor_1975.jpg",
    answer: "THE SUSPICIOUS DEATH OF A MINOR",
    year: "1975",
    tag: "classic"
  },
  {
    id: "f_2283",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110163/scoopcast_frames/Opening_Night_1977.jpg",
    answer: "OPENING NIGHT",
    year: "1977",
    tag: "classic"
  },
  {
    id: "f_2284",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110167/scoopcast_frames/Terrifier_2016.jpg",
    answer: "TERRIFIER",
    year: "2016",
    tag: "classic"
  },
  {
    id: "f_2285",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110169/scoopcast_frames/I_Spit_On_Your_Grave_1978.jpg",
    answer: "I SPIT ON YOUR GRAVE",
    year: "1978",
    tag: "classic"
  },
  {
    id: "f_2286",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110169/scoopcast_frames/The_Monkey_2025.jpg",
    answer: "THE MONKEY",
    year: "2025",
    tag: "new"
  },
  {
    id: "f_2287",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110170/scoopcast_frames/Red_White_and_Blue_2020.jpg",
    answer: "RED, WHITE & BLUE",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_2288",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110171/scoopcast_frames/Lovers_Rock_2020.jpg",
    answer: "LOVER'S ROCK",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_2289",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598096/scoopcast_frames/Aladdin_1992.jpg",
    answer: "ALADDIN",
    year: "1992",
    tag: "classic"
  },
  {
    id: "f_2290",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597936/scoopcast_frames/Revealer_2022.jpg",
    answer: "REVEALER",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2291",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110175/scoopcast_frames/Moon_Garden_2022.jpg",
    answer: "MOON GARDEN",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2292",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110175/scoopcast_frames/Gods_Creatures_2022.jpg",
    answer: "GOD'S CREATURES",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2293",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597761/scoopcast_frames/Sissy_2022.jpg",
    answer: "SISSY",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2294",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110178/scoopcast_frames/Invasion_of_the_Body_Snatchers_1978_1978.jpg",
    answer: "INVASION OF THE BODY SNATCHERS (1978)",
    year: "1978",
    tag: "classic"
  },
  {
    id: "f_2295",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110180/scoopcast_frames/She_Is_Conann_2023.jpg",
    answer: "SHE IS CONANN",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2296",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110180/scoopcast_frames/A_Day_At_The_Races_1937.jpg",
    answer: "A DAY AT THE RACES",
    year: "1937",
    tag: "classic"
  },
  {
    id: "f_2297",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110180/scoopcast_frames/Riceboy_Sleeps_2022.jpg",
    answer: "RICEBOY SLEEPS",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2298",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110181/scoopcast_frames/Teenage_Mutant_Ninja_Turtles_Mutant_Mayhem_2023.jpg",
    answer: "TEENAGE MUTANT NINJA TURTLES: MUTANT MAYHEM",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2299",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110183/scoopcast_frames/Misericordia_2024.jpg",
    answer: "MISERICORDIA",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2300",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110184/scoopcast_frames/The_Case_of_the_Scorpions_Tail_1971.jpg",
    answer: "THE CASE OF THE SCORPION'S TAIL",
    year: "1971",
    tag: "classic"
  },
  {
    id: "f_2301",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598761/scoopcast_frames/Wait_Until_Dark_1967.jpg",
    answer: "WAIT UNTIL DARK",
    year: "1967",
    tag: "classic"
  },
  {
    id: "f_2302",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597510/scoopcast_frames/Fresh_2022.jpg",
    answer: "FRESH",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2303",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599012/scoopcast_frames/Pulse_2001.jpg",
    answer: "PULSE",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_2304",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110185/scoopcast_frames/The_Bikeriders_2023.jpg",
    answer: "THE BIKERIDERS",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2305",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110186/scoopcast_frames/Bloodsuckers_2021.jpg",
    answer: "BLOODSUCKERS",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2306",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110187/scoopcast_frames/Beau_Is_Afraid_2023.jpg",
    answer: "BEAU IS AFRAID",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2307",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110189/scoopcast_frames/The_Pod_Generation_2023.jpg",
    answer: "THE POD GENERATION",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2308",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588824/scoopcast_frames/Fremont_2023.jpg",
    answer: "FREMONT",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2309",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110190/scoopcast_frames/Angel_Face_1952.jpg",
    answer: "ANGEL FACE",
    year: "1952",
    tag: "classic"
  },
  {
    id: "f_2310",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588074/scoopcast_frames/Pearls_of_the_Deep_1965.jpg",
    answer: "PEARLS OF THE DEEP",
    year: "1965",
    tag: "classic"
  },
  {
    id: "f_2311",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110191/scoopcast_frames/Okis_Movie_2010.jpg",
    answer: "OKI'S MOVIE",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_2312",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110193/scoopcast_frames/Mad_Fate_2023.jpg",
    answer: "MAD FATE",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2313",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588869/scoopcast_frames/The_Last_Emperor_1987.jpg",
    answer: "THE LAST EMPEROR",
    year: "1987",
    tag: "classic"
  },
  {
    id: "f_2314",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110194/scoopcast_frames/Pandora_and_the_Flying_Dutchman_1951.jpg",
    answer: "PANDORA AND THE FLYING DUTCHMAN",
    year: "1951",
    tag: "classic"
  },
  {
    id: "f_2315",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598285/scoopcast_frames/Uzumaki_2000.jpg",
    answer: "UZUMAKI",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_2316",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598704/scoopcast_frames/King_of_New_York_1990.jpg",
    answer: "KING OF NEW YORK",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_2317",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598007/scoopcast_frames/Comrades_Almost_A_Love_Story_1996.jpg",
    answer: "COMRADES: ALMOST A LOVE STORY",
    year: "1996",
    tag: "classic"
  },
  {
    id: "f_2318",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110206/scoopcast_frames/Glass_Onion_2022.jpg",
    answer: "GLASS ONION",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2319",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110207/scoopcast_frames/Apollo_10%C2%BD_A_Space_Age_Childhood_2022.jpg",
    answer: "APOLLO 10½: A SPACE AGE CHILDHOOD",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2320",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110209/scoopcast_frames/Beanpole_2019.jpg",
    answer: "BEANPOLE",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_2321",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598175/scoopcast_frames/The_Feeling_That_the_Time_for_Doing_Something_Has_Passed_2023.jpg",
    answer: "THE FEELING THAT THE TIME FOR DOING SOMETHING HAS PASSED",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2322",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598114/scoopcast_frames/Close_Your_Eyes_2023.jpg",
    answer: "CLOSE YOUR EYES",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2323",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110217/scoopcast_frames/Vulcanizadora_2024.jpg",
    answer: "VULCANIZADORA",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2324",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110220/scoopcast_frames/Ringu_1998.jpg",
    answer: "RINGU",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_2325",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598820/scoopcast_frames/Sisu_2022.jpg",
    answer: "SISU",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2326",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597769/scoopcast_frames/A_Streetcar_Named_Desire_1951.jpg",
    answer: "A STREETCAR NAMED DESIRE",
    year: "1951",
    tag: "classic"
  },
  {
    id: "f_2327",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110223/scoopcast_frames/Body_Snatchers_1993.jpg",
    answer: "BODY SNATCHERS",
    year: "1993",
    tag: "classic"
  },
  {
    id: "f_2328",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110225/scoopcast_frames/The_Living_Daylights_1987.jpg",
    answer: "THE LIVING DAYLIGHTS",
    year: "1987",
    tag: "classic"
  },
  {
    id: "f_2329",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110229/scoopcast_frames/Rouge_1987.jpg",
    answer: "ROUGE",
    year: "1987",
    tag: "classic"
  },
  {
    id: "f_2330",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597687/scoopcast_frames/Blackbird_Blackbird_Blackberry_2023.jpg",
    answer: "BLACKBIRD BLACKBIRD BLACKBERRY",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2331",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597708/scoopcast_frames/Saltburn_2023.jpg",
    answer: "SALTBURN",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2332",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110233/scoopcast_frames/The_Abyss_1989.jpg",
    answer: "THE ABYSS",
    year: "1989",
    tag: "classic"
  },
  {
    id: "f_2333",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110234/scoopcast_frames/Wild_Zero_1999.jpg",
    answer: "WILD ZERO",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_2334",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598531/scoopcast_frames/May_December_2023.jpg",
    answer: "MAY DECEMBER",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2335",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598274/scoopcast_frames/Eyimofe_This_Is_My_Desire_2020.jpg",
    answer: "EYIMOFE (THIS IS MY DESIRE)",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_2336",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589370/scoopcast_frames/The_Big_Easy_1986.jpg",
    answer: "THE BIG EASY",
    year: "1986",
    tag: "classic"
  },
  {
    id: "f_2337",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110236/scoopcast_frames/Ip_Man_2008.jpg",
    answer: "IP MAN",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_2338",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110237/scoopcast_frames/The_Cook_The_Thief_His_Wife_and_Her_Lover_1989.jpg",
    answer: "THE COOK, THE THIEF, HIS WIFE & HER LOVER",
    year: "1989",
    tag: "classic"
  },
  {
    id: "f_2339",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597387/scoopcast_frames/The_Last_Stand_2013.jpg",
    answer: "THE LAST STAND",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_2340",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110238/scoopcast_frames/The_Blob_1988.jpg",
    answer: "THE BLOB",
    year: "1988",
    tag: "classic"
  },
  {
    id: "f_2341",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110239/scoopcast_frames/Millennium_Mambo_2001.jpg",
    answer: "MILLENNIUM MAMBO",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_2342",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588931/scoopcast_frames/One_False_Move_1991.jpg",
    answer: "ONE FALSE MOVE",
    year: "1991",
    tag: "classic"
  },
  {
    id: "f_2343",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597448/scoopcast_frames/Impetigore_2019.jpg",
    answer: "IMPETIGORE",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_2344",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598528/scoopcast_frames/The_Beast_2023_2023.jpg",
    answer: "THE BEAST (2023)",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2345",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598105/scoopcast_frames/Hellraiser_Inferno_2000.jpg",
    answer: "HELLRAISER: INFERNO",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_2346",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597634/scoopcast_frames/Passages_2023.jpg",
    answer: "PASSAGES",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2347",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110247/scoopcast_frames/Men_In_Black_1997.jpg",
    answer: "MEN IN BLACK",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_2348",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597355/scoopcast_frames/Razorback_1984.jpg",
    answer: "RAZORBACK",
    year: "1984",
    tag: "classic"
  },
  {
    id: "f_2349",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589417/scoopcast_frames/National_Anthem_2023.jpg",
    answer: "NATIONAL ANTHEM",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2350",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597996/scoopcast_frames/West_Side_Story_2021_2021.jpg",
    answer: "WEST SIDE STORY (2021)",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2351",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110251/scoopcast_frames/Insidious_The_Red_Door_2023.jpg",
    answer: "INSIDIOUS: THE RED DOOR",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2352",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110252/scoopcast_frames/Shin_Kamen_Rider_2023.jpg",
    answer: "SHIN KAMEN RIDER",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2353",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110252/scoopcast_frames/Inside_The_Yellow_Cocoon_Shell_2023.jpg",
    answer: "INSIDE THE YELLOW COCOON SHELL",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2354",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589018/scoopcast_frames/Robot_Dreams_2023.jpg",
    answer: "ROBOT DREAMS",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2355",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110256/scoopcast_frames/Insidious_Chapter_3_2015.jpg",
    answer: "INSIDIOUS: CHAPTER 3",
    year: "2015",
    tag: "classic"
  },
  {
    id: "f_2356",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110256/scoopcast_frames/Days_of_Thunder_1990.jpg",
    answer: "DAYS OF THUNDER",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_2357",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110257/scoopcast_frames/Dead_Reckoning_1946.jpg",
    answer: "DEAD RECKONING",
    year: "1946",
    tag: "classic"
  },
  {
    id: "f_2358",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790587944/scoopcast_frames/Divinity_2023.jpg",
    answer: "DIVINITY",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2359",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110259/scoopcast_frames/Live_By_Night_2016.jpg",
    answer: "LIVE BY NIGHT",
    year: "2016",
    tag: "classic"
  },
  {
    id: "f_2360",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597377/scoopcast_frames/The_Outsiders_1983.jpg",
    answer: "THE OUTSIDERS",
    year: "1983",
    tag: "classic"
  },
  {
    id: "f_2361",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110267/scoopcast_frames/The_Red_Balloon_1956.jpg",
    answer: "THE RED BALLOON",
    year: "1956",
    tag: "classic"
  },
  {
    id: "f_2362",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598159/scoopcast_frames/Orlando_My_Political_Biography_2023.jpg",
    answer: "ORLANDO: MY POLITICAL BIOGRAPHY",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2363",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110268/scoopcast_frames/Peeping_Tom_1960.jpg",
    answer: "PEEPING TOM",
    year: "1960",
    tag: "classic"
  },
  {
    id: "f_2364",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589362/scoopcast_frames/Monster_2023.jpg",
    answer: "MONSTER",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2365",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597808/scoopcast_frames/Society_of_the_Snow_2023.jpg",
    answer: "SOCIETY OF THE SNOW",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2366",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110273/scoopcast_frames/Perfect_Days_2023.jpg",
    answer: "PERFECT DAYS",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2367",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598285/scoopcast_frames/Under_The_Light_2023.jpg",
    answer: "UNDER THE LIGHT",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2368",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110275/scoopcast_frames/Until_The_End_Of_The_World_1991.jpg",
    answer: "UNTIL THE END OF THE WORLD",
    year: "1991",
    tag: "classic"
  },
  {
    id: "f_2369",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589172/scoopcast_frames/Copshop_2021.jpg",
    answer: "COPSHOP",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2370",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588191/scoopcast_frames/White_Noise_2022.jpg",
    answer: "WHITE NOISE",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2371",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790587641/scoopcast_frames/A_Matter_of_Life_and_Death_1946.jpg",
    answer: "A MATTER OF LIFE AND DEATH",
    year: "1946",
    tag: "classic"
  },
  {
    id: "f_2372",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110279/scoopcast_frames/The_Witches_1990.jpg",
    answer: "THE WITCHES",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_2373",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598460/scoopcast_frames/The_Purple_Plain_1954.jpg",
    answer: "THE PURPLE PLAIN",
    year: "1954",
    tag: "classic"
  },
  {
    id: "f_2374",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588879/scoopcast_frames/Random_Acts_of_Violence_2019.jpg",
    answer: "RANDOM ACTS OF VIOLENCE",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_2375",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110284/scoopcast_frames/Gun_Crazy_1950.jpg",
    answer: "GUN CRAZY",
    year: "1950",
    tag: "classic"
  },
  {
    id: "f_2376",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598285/scoopcast_frames/The_Housemaid_2010_2010.jpg",
    answer: "THE HOUSEMAID (2010)",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_2377",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598774/scoopcast_frames/The_Music_Room_1958.jpg",
    answer: "THE MUSIC ROOM",
    year: "1958",
    tag: "classic"
  },
  {
    id: "f_2378",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110286/scoopcast_frames/Panique_1946.jpg",
    answer: "PANIQUE",
    year: "1946",
    tag: "classic"
  },
  {
    id: "f_2379",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110287/scoopcast_frames/Tokyo_Godfathers_2003.jpg",
    answer: "TOKYO GODFATHERS",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_2380",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110288/scoopcast_frames/France_2021.jpg",
    answer: "FRANCE",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2381",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110290/scoopcast_frames/Born_On_The_Fourth_of_July_1989.jpg",
    answer: "BORN ON THE FOURTH OF JULY",
    year: "1989",
    tag: "classic"
  },
  {
    id: "f_2382",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110291/scoopcast_frames/The_Last_of_Sheila_1973.jpg",
    answer: "THE LAST OF SHEILA",
    year: "1973",
    tag: "classic"
  },
  {
    id: "f_2383",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110291/scoopcast_frames/The_Golem_1920.jpg",
    answer: "THE GOLEM",
    year: "1920",
    tag: "classic"
  },
  {
    id: "f_2384",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110292/scoopcast_frames/Silver_Haze_2023.jpg",
    answer: "SILVER HAZE",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2385",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598901/scoopcast_frames/Die_Another_Day_2002.jpg",
    answer: "DIE ANOTHER DAY",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_2386",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598359/scoopcast_frames/Black_Bag_2025.jpg",
    answer: "BLACK BAG",
    year: "2025",
    tag: "new"
  },
  {
    id: "f_2387",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110295/scoopcast_frames/The_Spy_Who_Loved_Me_1977.jpg",
    answer: "THE SPY WHO LOVED ME",
    year: "1977",
    tag: "classic"
  },
  {
    id: "f_2388",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110296/scoopcast_frames/Red_Sorghum_1988.jpg",
    answer: "RED SORGHUM",
    year: "1988",
    tag: "classic"
  },
  {
    id: "f_2389",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599004/scoopcast_frames/Sanctuary_2022.jpg",
    answer: "SANCTUARY",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2390",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598297/scoopcast_frames/Daliland_2022.jpg",
    answer: "DALILAND",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2391",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599011/scoopcast_frames/Skinamarink_2022.jpg",
    answer: "SKINAMARINK",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2392",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597652/scoopcast_frames/Once_Upon_a_Time_in_China_1991.jpg",
    answer: "ONCE UPON A TIME IN CHINA",
    year: "1991",
    tag: "classic"
  },
  {
    id: "f_2393",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110300/scoopcast_frames/Fright_Night_2011_2011.jpg",
    answer: "FRIGHT NIGHT (2011)",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_2394",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790587746/scoopcast_frames/A_White_White_Day_2019.jpg",
    answer: "A WHITE, WHITE DAY",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_2395",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589440/scoopcast_frames/Amores_Perros_2000.jpg",
    answer: "AMORES PERROS",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_2396",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598520/scoopcast_frames/Boys_Go_To_Jupiter_2024.jpg",
    answer: "BOYS GO TO JUPITER",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2397",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598775/scoopcast_frames/Doctor_X_1932.jpg",
    answer: "DOCTOR X",
    year: "1932",
    tag: "classic"
  },
  {
    id: "f_2398",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110309/scoopcast_frames/Fantastic_Planet_1973.jpg",
    answer: "FANTASTIC PLANET",
    year: "1973",
    tag: "classic"
  },
  {
    id: "f_2399",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110309/scoopcast_frames/Sick_of_Myself_2022.jpg",
    answer: "SICK OF MYSELF",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2400",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588011/scoopcast_frames/The_Coward_1965.jpg",
    answer: "THE COWARD",
    year: "1965",
    tag: "classic"
  },
  {
    id: "f_2401",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110311/scoopcast_frames/Compa%C3%B1eros_1970.jpg",
    answer: "COMPAÑEROS",
    year: "1970",
    tag: "classic"
  },
  {
    id: "f_2402",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110315/scoopcast_frames/The_Host_2006.jpg",
    answer: "THE HOST",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_2403",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110315/scoopcast_frames/Pumpkinhead_1988.jpg",
    answer: "PUMPKINHEAD",
    year: "1988",
    tag: "classic"
  },
  {
    id: "f_2404",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110316/scoopcast_frames/Sans_Soleil_1983.jpg",
    answer: "SANS SOLEIL",
    year: "1983",
    tag: "classic"
  },
  {
    id: "f_2405",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110316/scoopcast_frames/The_Human_Condition_III_A_Soldiers_Prayer_1961.jpg",
    answer: "THE HUMAN CONDITION III: A SOLDIER'S PRAYER",
    year: "1961",
    tag: "classic"
  },
  {
    id: "f_2406",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589145/scoopcast_frames/Straight_Time_1978.jpg",
    answer: "STRAIGHT TIME",
    year: "1978",
    tag: "classic"
  },
  {
    id: "f_2407",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589418/scoopcast_frames/Evil_Does_Not_Exist_2023.jpg",
    answer: "EVIL DOES NOT EXIST",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2408",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110321/scoopcast_frames/The_Touch_1971.jpg",
    answer: "THE TOUCH",
    year: "1971",
    tag: "classic"
  },
  {
    id: "f_2409",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110324/scoopcast_frames/Fahrenheit_451_2018_2018.jpg",
    answer: "FAHRENHEIT 451 (2018)",
    year: "2018",
    tag: "classic"
  },
  {
    id: "f_2410",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110325/scoopcast_frames/Hell_Hole_2024.jpg",
    answer: "HELL HOLE",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2411",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790587646/scoopcast_frames/Kinds_of_Kindness_2024.jpg",
    answer: "KINDS OF KINDNESS",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2412",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110325/scoopcast_frames/All_The_Colours_Of_The_Dark_1972.jpg",
    answer: "ALL THE COLOURS OF THE DARK",
    year: "1972",
    tag: "classic"
  },
  {
    id: "f_2413",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110326/scoopcast_frames/The_Many_Saints_of_Newark_2021.jpg",
    answer: "THE MANY SAINTS OF NEWARK",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2414",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598409/scoopcast_frames/All_Of_Us_Strangers_2023.jpg",
    answer: "ALL OF US STRANGERS",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2415",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110330/scoopcast_frames/Balloon_2019.jpg",
    answer: "BALLOON",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_2416",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110331/scoopcast_frames/Them_1954.jpg",
    answer: "THEM!",
    year: "1954",
    tag: "classic"
  },
  {
    id: "f_2417",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597468/scoopcast_frames/Mangrove_2020.jpg",
    answer: "MANGROVE",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_2418",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110333/scoopcast_frames/Unfaithful_2002.jpg",
    answer: "UNFAITHFUL",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_2419",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110336/scoopcast_frames/The_Human_Condition_II_Road_to_Eternity_1959.jpg",
    answer: "THE HUMAN CONDITION II: ROAD TO ETERNITY",
    year: "1959",
    tag: "classic"
  },
  {
    id: "f_2420",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110336/scoopcast_frames/Legend_1985.jpg",
    answer: "LEGEND",
    year: "1985",
    tag: "classic"
  },
  {
    id: "f_2421",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110337/scoopcast_frames/All_You_Need_Is_Death_2023.jpg",
    answer: "ALL YOU NEED IS DEATH",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2422",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110339/scoopcast_frames/Space_Sweepers_2021.jpg",
    answer: "SPACE SWEEPERS",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2423",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588810/scoopcast_frames/House_By_The_River_1950.jpg",
    answer: "HOUSE BY THE RIVER",
    year: "1950",
    tag: "classic"
  },
  {
    id: "f_2424",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598719/scoopcast_frames/Scrapper_2023.jpg",
    answer: "SCRAPPER",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2425",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110342/scoopcast_frames/Unwelcome_2022.jpg",
    answer: "UNWELCOME",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2426",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110343/scoopcast_frames/Nandor_Fodor_and_the_Talking_Mongoose_2023.jpg",
    answer: "NANDOR FODOR AND THE TALKING MONGOOSE",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2427",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110345/scoopcast_frames/Dracula_2025_Besson_2025.jpg",
    answer: "DRACULA (2025) (BESSON)",
    year: "2025",
    tag: "new"
  },
  {
    id: "f_2428",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589177/scoopcast_frames/Ikarie_XB_1_1963.jpg",
    answer: "IKARIE XB 1",
    year: "1963",
    tag: "classic"
  },
  {
    id: "f_2429",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589368/scoopcast_frames/For_Your_Eyes_Only_1981.jpg",
    answer: "FOR YOUR EYES ONLY",
    year: "1981",
    tag: "classic"
  },
  {
    id: "f_2430",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110349/scoopcast_frames/The_Woman_in_the_Window_2021.jpg",
    answer: "THE WOMAN IN THE WINDOW",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2431",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110349/scoopcast_frames/Never_Look_Away_2018.jpg",
    answer: "NEVER LOOK AWAY",
    year: "2018",
    tag: "classic"
  },
  {
    id: "f_2432",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110350/scoopcast_frames/The_Blue_Caftan_2022.jpg",
    answer: "THE BLUE CAFTAN",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2433",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110352/scoopcast_frames/Education_2020.jpg",
    answer: "EDUCATION",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_2434",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110352/scoopcast_frames/Mission_Impossible_Dead_Reckoning_Part_One_2023.jpg",
    answer: "MISSION: IMPOSSIBLE - DEAD RECKONING PART ONE",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2435",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110352/scoopcast_frames/Starred_Up_2013.jpg",
    answer: "STARRED UP",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_2436",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110354/scoopcast_frames/Dark_Water_2005_2005.jpg",
    answer: "DARK WATER (2005)",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_2437",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110355/scoopcast_frames/Red_Rooms_2023.jpg",
    answer: "RED ROOMS",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2438",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597623/scoopcast_frames/The_Green_Knight_2021.jpg",
    answer: "THE GREEN KNIGHT",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2439",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110355/scoopcast_frames/Vesper_2022.jpg",
    answer: "VESPER",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2440",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597686/scoopcast_frames/After_Blue_2021.jpg",
    answer: "AFTER BLUE",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2441",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597495/scoopcast_frames/A_Good_Year_2006.jpg",
    answer: "A GOOD YEAR",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_2442",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110359/scoopcast_frames/Rebel_Moon_Part_One_A_Child_of_Fire_2023.jpg",
    answer: "REBEL MOON - PART ONE: A CHILD OF FIRE",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2443",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589439/scoopcast_frames/Showing_Up_2022.jpg",
    answer: "SHOWING UP",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2444",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598121/scoopcast_frames/Soft_Liquid_Center_2023.jpg",
    answer: "SOFT LIQUID CENTER",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2445",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597631/scoopcast_frames/Hellraiser_Judgement_2018.jpg",
    answer: "HELLRAISER: JUDGEMENT",
    year: "2018",
    tag: "classic"
  },
  {
    id: "f_2446",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598829/scoopcast_frames/El_Cid_1961.jpg",
    answer: "EL CID",
    year: "1961",
    tag: "classic"
  },
  {
    id: "f_2447",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597888/scoopcast_frames/Black_Christmas_2006_2006.jpg",
    answer: "BLACK CHRISTMAS (2006)",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_2448",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589426/scoopcast_frames/Body_of_Lies_2008.jpg",
    answer: "BODY OF LIES",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_2449",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589485/scoopcast_frames/Sid_and_Nancy_1986.jpg",
    answer: "SID AND NANCY",
    year: "1986",
    tag: "classic"
  },
  {
    id: "f_2450",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598056/scoopcast_frames/Bones_and_All_2022.jpg",
    answer: "BONES AND ALL",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2451",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597748/scoopcast_frames/Unlocked_2023.jpg",
    answer: "UNLOCKED",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2452",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110367/scoopcast_frames/The_Lady_Vanishes_1938.jpg",
    answer: "THE LADY VANISHES",
    year: "1938",
    tag: "classic"
  },
  {
    id: "f_2453",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597822/scoopcast_frames/Bull_2021.jpg",
    answer: "BULL",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2454",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598766/scoopcast_frames/Planet_of_the_Apes_1968_1968.jpg",
    answer: "PLANET OF THE APES (1968)",
    year: "1968",
    tag: "classic"
  },
  {
    id: "f_2455",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598691/scoopcast_frames/Baby_Its_You_1983.jpg",
    answer: "BABY IT'S YOU",
    year: "1983",
    tag: "classic"
  },
  {
    id: "f_2456",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597382/scoopcast_frames/Spontaneous_2020.jpg",
    answer: "SPONTANEOUS",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_2457",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589428/scoopcast_frames/Life_and_Nothing_More_1992.jpg",
    answer: "LIFE, AND NOTHING MORE",
    year: "1992",
    tag: "classic"
  },
  {
    id: "f_2458",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110374/scoopcast_frames/Breaker_Morant_1980.jpg",
    answer: "BREAKER MORANT",
    year: "1980",
    tag: "classic"
  },
  {
    id: "f_2459",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110375/scoopcast_frames/Speak_No_Evil_2022.jpg",
    answer: "SPEAK NO EVIL",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2460",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110375/scoopcast_frames/Oceans_Twelve_2004.jpg",
    answer: "OCEAN'S TWELVE",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_2461",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110377/scoopcast_frames/Triple_Frontier_2019.jpg",
    answer: "TRIPLE FRONTIER",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_2462",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110378/scoopcast_frames/A_Man_Escaped_1956.jpg",
    answer: "A MAN ESCAPED",
    year: "1956",
    tag: "classic"
  },
  {
    id: "f_2463",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597996/scoopcast_frames/The_Uninvited_1944.jpg",
    answer: "THE UNINVITED",
    year: "1944",
    tag: "classic"
  },
  {
    id: "f_2464",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110382/scoopcast_frames/Visible_Secret_2001.jpg",
    answer: "VISIBLE SECRET",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_2465",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599017/scoopcast_frames/Cutie_Honey_2004.jpg",
    answer: "CUTIE HONEY",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_2466",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598515/scoopcast_frames/Memories_of_Murder_2003.jpg",
    answer: "MEMORIES OF MURDER",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_2467",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598470/scoopcast_frames/Grabbers_2012.jpg",
    answer: "GRABBERS",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_2468",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598128/scoopcast_frames/About_Dry_Grasses_2023.jpg",
    answer: "ABOUT DRY GRASSES",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2469",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597764/scoopcast_frames/Punishment_Park_1971.jpg",
    answer: "PUNISHMENT PARK",
    year: "1971",
    tag: "classic"
  },
  {
    id: "f_2470",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110390/scoopcast_frames/George_Washington_2000.jpg",
    answer: "GEORGE WASHINGTON",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_2471",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598393/scoopcast_frames/Election_1999.jpg",
    answer: "ELECTION",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_2472",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110392/scoopcast_frames/Kiss_of_Death_1947.jpg",
    answer: "KISS OF DEATH",
    year: "1947",
    tag: "classic"
  },
  {
    id: "f_2473",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110393/scoopcast_frames/Hellraiser_Deader_2005.jpg",
    answer: "HELLRAISER: DEADER",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_2474",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598460/scoopcast_frames/Beatrice_Cenci_1969.jpg",
    answer: "BEATRICE CENCI",
    year: "1969",
    tag: "classic"
  },
  {
    id: "f_2475",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589470/scoopcast_frames/Three_Thousand_Years_of_Longing_2022.jpg",
    answer: "THREE THOUSAND YEARS OF LONGING",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2476",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110397/scoopcast_frames/The_World_is_Not_Enough_1999.jpg",
    answer: "THE WORLD IS NOT ENOUGH",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_2477",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598838/scoopcast_frames/The_Old_Dark_House_1932.jpg",
    answer: "THE OLD DARK HOUSE",
    year: "1932",
    tag: "classic"
  },
  {
    id: "f_2478",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589482/scoopcast_frames/Ip_Man_3_2015.jpg",
    answer: "IP MAN 3",
    year: "2015",
    tag: "classic"
  },
  {
    id: "f_2479",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598173/scoopcast_frames/The_Manchurian_Candidate_1962_1962.jpg",
    answer: "THE MANCHURIAN CANDIDATE (1962)",
    year: "1962",
    tag: "classic"
  },
  {
    id: "f_2480",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597392/scoopcast_frames/Sky_Captain_and_the_World_of_Tomorrow_2004.jpg",
    answer: "SKY CAPTAIN AND THE WORLD OF TOMORROW",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_2481",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598116/scoopcast_frames/Pendas_Fen_1974.jpg",
    answer: "PENDA'S FEN",
    year: "1974",
    tag: "classic"
  },
  {
    id: "f_2482",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597798/scoopcast_frames/The_Taste_of_Things_2023.jpg",
    answer: "THE TASTE OF THINGS",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2483",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110406/scoopcast_frames/Contact_1997.jpg",
    answer: "CONTACT",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_2484",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110407/scoopcast_frames/We_Are_Zombies_2023.jpg",
    answer: "WE ARE ZOMBIES",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2485",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598890/scoopcast_frames/A_Tree_Grows_In_Brooklyn_1945.jpg",
    answer: "A TREE GROWS IN BROOKLYN",
    year: "1945",
    tag: "classic"
  },
  {
    id: "f_2486",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110411/scoopcast_frames/Dick_Tracy_1990.jpg",
    answer: "DICK TRACY",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_2487",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110412/scoopcast_frames/Stop_Making_Sense_1984.jpg",
    answer: "STOP MAKING SENSE",
    year: "1984",
    tag: "classic"
  },
  {
    id: "f_2488",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598825/scoopcast_frames/The_Last_Duel_2021.jpg",
    answer: "THE LAST DUEL",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2489",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598174/scoopcast_frames/Die_My_Love_2025.jpg",
    answer: "DIE MY LOVE",
    year: "2025",
    tag: "new"
  },
  {
    id: "f_2490",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598708/scoopcast_frames/Conan_The_Destroyer_1984.jpg",
    answer: "CONAN THE DESTROYER",
    year: "1984",
    tag: "classic"
  },
  {
    id: "f_2491",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110416/scoopcast_frames/Long_Shot_2019.jpg",
    answer: "LONG SHOT",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_2492",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110416/scoopcast_frames/The_Great_Gatsby_2013_2013.jpg",
    answer: "THE GREAT GATSBY (2013)",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_2493",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110417/scoopcast_frames/Celeste_2018.jpg",
    answer: "CELESTE",
    year: "2018",
    tag: "classic"
  },
  {
    id: "f_2494",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110418/scoopcast_frames/It_Chapter_Two_2019.jpg",
    answer: "IT CHAPTER TWO",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_2495",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110418/scoopcast_frames/Anatomy_of_a_Murder_1959.jpg",
    answer: "ANATOMY OF A MURDER",
    year: "1959",
    tag: "classic"
  },
  {
    id: "f_2496",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110420/scoopcast_frames/3_Iron_2004.jpg",
    answer: "3-IRON",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_2497",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110420/scoopcast_frames/The_Heroic_Trio_1993.jpg",
    answer: "THE HEROIC TRIO",
    year: "1993",
    tag: "classic"
  },
  {
    id: "f_2498",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110421/scoopcast_frames/On_The_Silver_Globe_1988.jpg",
    answer: "ON THE SILVER GLOBE",
    year: "1988",
    tag: "classic"
  },
  {
    id: "f_2499",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597974/scoopcast_frames/Blue_Jean_2022.jpg",
    answer: "BLUE JEAN",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2500",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597793/scoopcast_frames/The_Electrical_Life_of_Louis_Wain_2021.jpg",
    answer: "THE ELECTRICAL LIFE OF LOUIS WAIN",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2501",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588254/scoopcast_frames/Australia_2008.jpg",
    answer: "AUSTRALIA",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_2502",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110424/scoopcast_frames/Dont_Breathe_2_2021.jpg",
    answer: "DON'T BREATHE 2",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2503",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110424/scoopcast_frames/Kaboom_2010.jpg",
    answer: "KABOOM",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_2504",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597754/scoopcast_frames/Goldfinger_1964.jpg",
    answer: "GOLDFINGER",
    year: "1964",
    tag: "classic"
  },
  {
    id: "f_2505",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110426/scoopcast_frames/Do_Revenge_2022.jpg",
    answer: "DO REVENGE",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2506",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110427/scoopcast_frames/Medium_Cool_1969.jpg",
    answer: "MEDIUM COOL",
    year: "1969",
    tag: "classic"
  },
  {
    id: "f_2507",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598829/scoopcast_frames/In_Time_2011.jpg",
    answer: "IN TIME",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_2508",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598818/scoopcast_frames/Rose_Plays_Julie_2019.jpg",
    answer: "ROSE PLAYS JULIE",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_2509",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599013/scoopcast_frames/Basket_Case_1982.jpg",
    answer: "BASKET CASE",
    year: "1982",
    tag: "classic"
  },
  {
    id: "f_2510",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589435/scoopcast_frames/Mami_Wata_2023.jpg",
    answer: "MAMI WATA",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2511",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599068/scoopcast_frames/Joint_Security_Area_2000.jpg",
    answer: "JOINT SECURITY AREA",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_2512",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110434/scoopcast_frames/Cure_1997.jpg",
    answer: "CURE",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_2513",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110434/scoopcast_frames/Black_Tight_Killers_1966.jpg",
    answer: "BLACK TIGHT KILLERS",
    year: "1966",
    tag: "classic"
  },
  {
    id: "f_2514",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110435/scoopcast_frames/Blindfire_2020.jpg",
    answer: "BLINDFIRE",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_2515",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110437/scoopcast_frames/Kin_dza_dza_1986.jpg",
    answer: "KIN-DZA-DZA!",
    year: "1986",
    tag: "classic"
  },
  {
    id: "f_2516",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110438/scoopcast_frames/Godzilla_Raids_Again_1955.jpg",
    answer: "GODZILLA RAIDS AGAIN",
    year: "1955",
    tag: "classic"
  },
  {
    id: "f_2517",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589083/scoopcast_frames/Gasoline_Rainbow_2023.jpg",
    answer: "GASOLINE RAINBOW",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2518",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589481/scoopcast_frames/American_Fiction_2023.jpg",
    answer: "AMERICAN FICTION",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2519",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110442/scoopcast_frames/Highlander_1986.jpg",
    answer: "HIGHLANDER",
    year: "1986",
    tag: "classic"
  },
  {
    id: "f_2520",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790587947/scoopcast_frames/Alien_Romulus_2024.jpg",
    answer: "ALIEN: ROMULUS",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2521",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598108/scoopcast_frames/Once_A_Thief_1991.jpg",
    answer: "ONCE A THIEF",
    year: "1991",
    tag: "classic"
  },
  {
    id: "f_2522",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110445/scoopcast_frames/Anatomy_of_a_Fall_2023.jpg",
    answer: "ANATOMY OF A FALL",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2523",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110447/scoopcast_frames/Burst_City_1982.jpg",
    answer: "BURST CITY",
    year: "1982",
    tag: "classic"
  },
  {
    id: "f_2524",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110448/scoopcast_frames/The_Phantom_Carriage_1921.jpg",
    answer: "THE PHANTOM CARRIAGE",
    year: "1921",
    tag: "classic"
  },
  {
    id: "f_2525",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110450/scoopcast_frames/Hellraiser_Hellseeker_2002.jpg",
    answer: "HELLRAISER: HELLSEEKER",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_2526",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110452/scoopcast_frames/Westworld_1973.jpg",
    answer: "WESTWORLD",
    year: "1973",
    tag: "classic"
  },
  {
    id: "f_2527",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589147/scoopcast_frames/Key_Largo_1948.jpg",
    answer: "KEY LARGO",
    year: "1948",
    tag: "classic"
  },
  {
    id: "f_2528",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589386/scoopcast_frames/Maggie_Moores_2023.jpg",
    answer: "MAGGIE MOORE(S)",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2529",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110453/scoopcast_frames/Azrael_2024.jpg",
    answer: "AZRAEL",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2530",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597993/scoopcast_frames/Leave_Her_To_Heaven_1945.jpg",
    answer: "LEAVE HER TO HEAVEN",
    year: "1945",
    tag: "classic"
  },
  {
    id: "f_2531",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110457/scoopcast_frames/Dillinger_is_Dead_1969.jpg",
    answer: "DILLINGER IS DEAD",
    year: "1969",
    tag: "classic"
  },
  {
    id: "f_2532",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110458/scoopcast_frames/You_Wont_Be_Alone_2022.jpg",
    answer: "YOU WON'T BE ALONE",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2533",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598772/scoopcast_frames/After_Yang_2021.jpg",
    answer: "AFTER YANG",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2534",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588805/scoopcast_frames/All_Dirt_Roads_Taste_of_Salt_2023.jpg",
    answer: "ALL DIRT ROADS TASTE OF SALT",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2535",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110461/scoopcast_frames/The_Taking_of_Pelham_123_2009_2009.jpg",
    answer: "THE TAKING OF PELHAM 123 (2009)",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_2536",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597693/scoopcast_frames/Dogman_2018.jpg",
    answer: "DOGMAN",
    year: "2018",
    tag: "classic"
  },
  {
    id: "f_2537",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588005/scoopcast_frames/Brooklyn_45_2023.jpg",
    answer: "BROOKLYN 45",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2538",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110465/scoopcast_frames/Fallen_Leaves_2023.jpg",
    answer: "FALLEN LEAVES",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2539",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588187/scoopcast_frames/The_Incident_1967.jpg",
    answer: "THE INCIDENT",
    year: "1967",
    tag: "classic"
  },
  {
    id: "f_2540",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599072/scoopcast_frames/Destroy_All_Neighbours_2024.jpg",
    answer: "DESTROY ALL NEIGHBOURS",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2541",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110470/scoopcast_frames/In_Which_We_Serve_1942.jpg",
    answer: "IN WHICH WE SERVE",
    year: "1942",
    tag: "classic"
  },
  {
    id: "f_2542",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110471/scoopcast_frames/Reds_1981.jpg",
    answer: "REDS",
    year: "1981",
    tag: "classic"
  },
  {
    id: "f_2543",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110471/scoopcast_frames/Kuroneko_1968.jpg",
    answer: "KURONEKO",
    year: "1968",
    tag: "classic"
  },
  {
    id: "f_2544",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110472/scoopcast_frames/The_Munsters_2022.jpg",
    answer: "THE MUNSTERS",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2545",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110473/scoopcast_frames/The_Feast_2021.jpg",
    answer: "THE FEAST",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2546",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110474/scoopcast_frames/The_Swimming_Pool_1969.jpg",
    answer: "THE SWIMMING POOL",
    year: "1969",
    tag: "classic"
  },
  {
    id: "f_2547",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597755/scoopcast_frames/The_Bad_and_the_Beautiful_1952.jpg",
    answer: "THE BAD AND THE BEAUTIFUL",
    year: "1952",
    tag: "classic"
  },
  {
    id: "f_2548",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110475/scoopcast_frames/The_Dark_Crystal_1982.jpg",
    answer: "THE DARK CRYSTAL",
    year: "1982",
    tag: "classic"
  },
  {
    id: "f_2549",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589327/scoopcast_frames/Top_Gun_Maverick_2022.jpg",
    answer: "TOP GUN: MAVERICK",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2550",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597629/scoopcast_frames/Battle_Beyond_the_Stars_1980.jpg",
    answer: "BATTLE BEYOND THE STARS",
    year: "1980",
    tag: "classic"
  },
  {
    id: "f_2551",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110478/scoopcast_frames/This_Much_I_Know_To_Be_True_2022.jpg",
    answer: "THIS MUCH I KNOW TO BE TRUE",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2552",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597679/scoopcast_frames/Carmen_From_Kawachi_1966.jpg",
    answer: "CARMEN FROM KAWACHI",
    year: "1966",
    tag: "classic"
  },
  {
    id: "f_2553",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589293/scoopcast_frames/Mouchette_1967.jpg",
    answer: "MOUCHETTE",
    year: "1967",
    tag: "classic"
  },
  {
    id: "f_2554",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110482/scoopcast_frames/Phantom_Lady_1944.jpg",
    answer: "PHANTOM LADY",
    year: "1944",
    tag: "classic"
  },
  {
    id: "f_2555",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110483/scoopcast_frames/Happers_Comet_2022.jpg",
    answer: "HAPPER'S COMET",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2556",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598182/scoopcast_frames/Enys_Men_2022.jpg",
    answer: "ENYS MEN",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2557",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110486/scoopcast_frames/The_Third_Part_of_the_Night_1971.jpg",
    answer: "THE THIRD PART OF THE NIGHT",
    year: "1971",
    tag: "classic"
  },
  {
    id: "f_2558",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110493/scoopcast_frames/Kingdom_of_Heaven_2005.jpg",
    answer: "KINGDOM OF HEAVEN",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_2559",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110495/scoopcast_frames/Of_An_Age_2022.jpg",
    answer: "OF AN AGE",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2560",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597675/scoopcast_frames/The_Swan_2023.jpg",
    answer: "THE SWAN",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2561",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110496/scoopcast_frames/Death_Walks_On_High_Heels_1971.jpg",
    answer: "DEATH WALKS ON HIGH HEELS",
    year: "1971",
    tag: "classic"
  },
  {
    id: "f_2562",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110501/scoopcast_frames/Snowbound_2017.jpg",
    answer: "SNOWBOUND",
    year: "2017",
    tag: "classic"
  },
  {
    id: "f_2563",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110502/scoopcast_frames/Halloween_Ends_2022.jpg",
    answer: "HALLOWEEN ENDS",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2564",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110502/scoopcast_frames/Shanghai_Triad_1995.jpg",
    answer: "SHANGHAI TRIAD",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_2565",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110504/scoopcast_frames/The_Substance_2024.jpg",
    answer: "THE SUBSTANCE",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2566",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110506/scoopcast_frames/Twixt_2011.jpg",
    answer: "TWIXT",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_2567",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598131/scoopcast_frames/House_of_Wax_2005.jpg",
    answer: "HOUSE OF WAX",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_2568",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598188/scoopcast_frames/The_Novelists_Film_2022.jpg",
    answer: "THE NOVELIST'S FILM",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2569",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598286/scoopcast_frames/Luce_2019.jpg",
    answer: "LUCE",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_2570",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110512/scoopcast_frames/Crazy_About_Her_2021.jpg",
    answer: "CRAZY ABOUT HER",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2571",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110513/scoopcast_frames/One_Battle_After_Another_2025.jpg",
    answer: "ONE BATTLE AFTER ANOTHER",
    year: "2025",
    tag: "new"
  },
  {
    id: "f_2572",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598763/scoopcast_frames/The_Quiet_Girl_2022.jpg",
    answer: "THE QUIET GIRL",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2573",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110516/scoopcast_frames/Candyman_2021_2021.jpg",
    answer: "CANDYMAN (2021)",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2574",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110531/scoopcast_frames/Dellamorte_Dellamore_1994.jpg",
    answer: "DELLAMORTE DELLAMORE",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_2575",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110533/scoopcast_frames/A_Dark_Song_2016.jpg",
    answer: "A DARK SONG",
    year: "2016",
    tag: "classic"
  },
  {
    id: "f_2576",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110534/scoopcast_frames/In_Front_Of_Your_Face_2021.jpg",
    answer: "IN FRONT OF YOUR FACE",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2577",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110534/scoopcast_frames/Anything_For_Jackson_2020.jpg",
    answer: "ANYTHING FOR JACKSON",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_2578",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110535/scoopcast_frames/Wildling_2018.jpg",
    answer: "WILDLING",
    year: "2018",
    tag: "classic"
  },
  {
    id: "f_2579",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597885/scoopcast_frames/The_Tale_of_Princess_Kaguya_2013.jpg",
    answer: "THE TALE OF PRINCESS KAGUYA",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_2580",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598480/scoopcast_frames/Shin_Godzilla_2016.jpg",
    answer: "SHIN GODZILLA",
    year: "2016",
    tag: "classic"
  },
  {
    id: "f_2581",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790587886/scoopcast_frames/Patton_1970.jpg",
    answer: "PATTON",
    year: "1970",
    tag: "classic"
  },
  {
    id: "f_2582",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110539/scoopcast_frames/Song_of_the_Sea_2014.jpg",
    answer: "SONG OF THE SEA",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_2583",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110540/scoopcast_frames/Le_Plaisir_1952.jpg",
    answer: "LE PLAISIR",
    year: "1952",
    tag: "classic"
  },
  {
    id: "f_2584",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110541/scoopcast_frames/The_Wages_of_Fear_1953.jpg",
    answer: "THE WAGES OF FEAR",
    year: "1953",
    tag: "classic"
  },
  {
    id: "f_2585",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110541/scoopcast_frames/The_Fabelmans_2022.jpg",
    answer: "THE FABELMANS",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2586",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110542/scoopcast_frames/Past_Lives_2023.jpg",
    answer: "PAST LIVES",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2587",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110544/scoopcast_frames/Criss_Cross_1949.jpg",
    answer: "CRISS CROSS",
    year: "1949",
    tag: "classic"
  },
  {
    id: "f_2588",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598480/scoopcast_frames/Deadly_Circuit_1983.jpg",
    answer: "DEADLY CIRCUIT",
    year: "1983",
    tag: "classic"
  },
  {
    id: "f_2589",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598231/scoopcast_frames/Water_Drops_on_Burning_Rocks_2000.jpg",
    answer: "WATER DROPS ON BURNING ROCKS",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_2590",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597450/scoopcast_frames/The_Motorcycle_Diaries_2004.jpg",
    answer: "THE MOTORCYCLE DIARIES",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_2591",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110549/scoopcast_frames/Persepolis_2007.jpg",
    answer: "PERSEPOLIS",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_2592",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589480/scoopcast_frames/Death_Sentence_2007.jpg",
    answer: "DEATH SENTENCE",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_2593",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598045/scoopcast_frames/Falling_2020.jpg",
    answer: "FALLING",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_2594",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110551/scoopcast_frames/Live_and_Let_Die_1973.jpg",
    answer: "LIVE AND LET DIE",
    year: "1973",
    tag: "classic"
  },
  {
    id: "f_2595",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597983/scoopcast_frames/Hard_Target_1993.jpg",
    answer: "HARD TARGET",
    year: "1993",
    tag: "classic"
  },
  {
    id: "f_2596",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110555/scoopcast_frames/Babysitter_2022.jpg",
    answer: "BABYSITTER",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2597",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597357/scoopcast_frames/Empire_of_Light_2022.jpg",
    answer: "EMPIRE OF LIGHT",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2598",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110556/scoopcast_frames/A_Different_Man_2026.jpg",
    answer: "A DIFFERENT MAN",
    year: "2026",
    tag: "new"
  },
  {
    id: "f_2599",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589426/scoopcast_frames/Typhoon_Club_1985.jpg",
    answer: "TYPHOON CLUB",
    year: "1985",
    tag: "classic"
  },
  {
    id: "f_2600",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110561/scoopcast_frames/Texas_Adios_1966.jpg",
    answer: "TEXAS, ADIOS",
    year: "1966",
    tag: "classic"
  },
  {
    id: "f_2601",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598122/scoopcast_frames/Insidious_2010.jpg",
    answer: "INSIDIOUS",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_2602",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110567/scoopcast_frames/Terrifier_2_2022.jpg",
    answer: "TERRIFIER 2",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2603",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790587656/scoopcast_frames/Eros_2004.jpg",
    answer: "EROS",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_2604",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110568/scoopcast_frames/Oddity_2024.jpg",
    answer: "ODDITY",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2605",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110569/scoopcast_frames/The_Spiral_Staircase_1946.jpg",
    answer: "THE SPIRAL STAIRCASE",
    year: "1946",
    tag: "classic"
  },
  {
    id: "f_2606",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598337/scoopcast_frames/Addams_Family_Values_1993.jpg",
    answer: "ADDAMS FAMILY VALUES",
    year: "1993",
    tag: "classic"
  },
  {
    id: "f_2607",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110571/scoopcast_frames/Finding_Forrester_2000.jpg",
    answer: "FINDING FORRESTER",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_2608",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110573/scoopcast_frames/Joyland_2022.jpg",
    answer: "JOYLAND",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2609",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110574/scoopcast_frames/The_Good_Nurse_2022.jpg",
    answer: "THE GOOD NURSE",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2610",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790587750/scoopcast_frames/Shin_Ultraman_2022.jpg",
    answer: "SHIN ULTRAMAN",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2611",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110577/scoopcast_frames/Creed_III_2023.jpg",
    answer: "CREED III",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2612",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110578/scoopcast_frames/The_Sacrifice_Game_2023.jpg",
    answer: "THE SACRIFICE GAME",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2613",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598341/scoopcast_frames/The_Green_Mile_1999.jpg",
    answer: "THE GREEN MILE",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_2614",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597924/scoopcast_frames/The_Nowhere_Inn_2020.jpg",
    answer: "THE NOWHERE INN",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_2615",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110581/scoopcast_frames/Strawberry_Mansion_2021.jpg",
    answer: "STRAWBERRY MANSION",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2616",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110584/scoopcast_frames/Dogfight_1991.jpg",
    answer: "DOGFIGHT",
    year: "1991",
    tag: "classic"
  },
  {
    id: "f_2617",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110585/scoopcast_frames/The_Boy_and_The_Heron_2023.jpg",
    answer: "THE BOY AND THE HERON",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2618",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110585/scoopcast_frames/Full_River_Red_2023.jpg",
    answer: "FULL RIVER RED",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2619",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589021/scoopcast_frames/Flowers_of_Shanghai_1998.jpg",
    answer: "FLOWERS OF SHANGHAI",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_2620",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598645/scoopcast_frames/The_Monk_and_The_Gun_2023.jpg",
    answer: "THE MONK AND THE GUN",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2621",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110590/scoopcast_frames/Village_of_the_Damned_1960.jpg",
    answer: "VILLAGE OF THE DAMNED",
    year: "1960",
    tag: "classic"
  },
  {
    id: "f_2622",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110591/scoopcast_frames/The_New_Boy_2023.jpg",
    answer: "THE NEW BOY",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2623",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597933/scoopcast_frames/The_Appaloosa_1996.jpg",
    answer: "THE APPALOOSA",
    year: "1996",
    tag: "classic"
  },
  {
    id: "f_2624",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790587664/scoopcast_frames/Robin_Hood_1973_1973.jpg",
    answer: "ROBIN HOOD (1973)",
    year: "1973",
    tag: "classic"
  },
  {
    id: "f_2625",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110594/scoopcast_frames/Boston_Strangler_2023.jpg",
    answer: "BOSTON STRANGLER",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2626",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598838/scoopcast_frames/Last_Summer_2023.jpg",
    answer: "LAST SUMMER",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2627",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110595/scoopcast_frames/The_Amityville_Horror_1979.jpg",
    answer: "THE AMITYVILLE HORROR",
    year: "1979",
    tag: "classic"
  },
  {
    id: "f_2628",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110595/scoopcast_frames/The_Swimmer_1968.jpg",
    answer: "THE SWIMMER",
    year: "1968",
    tag: "classic"
  },
  {
    id: "f_2629",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598462/scoopcast_frames/The_Innocents_2021_2021.jpg",
    answer: "THE INNOCENTS (2021)",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2630",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110599/scoopcast_frames/Speed_1994.jpg",
    answer: "SPEED",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_2631",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110601/scoopcast_frames/The_Empty_Man_2020.jpg",
    answer: "THE EMPTY MAN",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_2632",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598896/scoopcast_frames/Beauty_and_the_Beast_2014_2014.jpg",
    answer: "BEAUTY AND THE BEAST (2014)",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_2633",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598286/scoopcast_frames/Festen_1998.jpg",
    answer: "FESTEN",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_2634",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110604/scoopcast_frames/Seneca_On_The_Creation_Of_Earthquakes_2023.jpg",
    answer: "SENECA: ON THE CREATION OF EARTHQUAKES",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2635",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790604927/scoopcast_frames/A_Tale_of_Winter_1992.jpg",
    answer: "A TALE OF WINTER",
    year: "1992",
    tag: "classic"
  },
  {
    id: "f_2636",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110605/scoopcast_frames/The_Silent_Twins_2022.jpg",
    answer: "THE SILENT TWINS",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2637",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598408/scoopcast_frames/The_Exorcist_Believer_2023.jpg",
    answer: "THE EXORCIST: BELIEVER",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2638",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597459/scoopcast_frames/Amsterdam_2022.jpg",
    answer: "AMSTERDAM",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2639",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110609/scoopcast_frames/The_Eternal_Daughter_2022.jpg",
    answer: "THE ETERNAL DAUGHTER",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2640",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598472/scoopcast_frames/Everything_Everywhere_All_At_Once_2022.jpg",
    answer: "EVERYTHING EVERYWHERE ALL AT ONCE",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2641",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110610/scoopcast_frames/Abuse_of_Weakness_2013.jpg",
    answer: "ABUSE OF WEAKNESS",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_2642",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598035/scoopcast_frames/Alienoid_2022.jpg",
    answer: "ALIENOID",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2643",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110613/scoopcast_frames/True_Lies_1994.jpg",
    answer: "TRUE LIES",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_2644",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110613/scoopcast_frames/The_Mexican_2001.jpg",
    answer: "THE MEXICAN",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_2645",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110613/scoopcast_frames/Ma_Vie_En_Rose_1997.jpg",
    answer: "MA VIE EN ROSE",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_2646",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110614/scoopcast_frames/The_Colour_Purple_2023_2023.jpg",
    answer: "THE COLOUR PURPLE (2023)",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2647",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110616/scoopcast_frames/Night_of_the_Blood_Monster_1970.jpg",
    answer: "NIGHT OF THE BLOOD MONSTER",
    year: "1970",
    tag: "classic"
  },
  {
    id: "f_2648",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110618/scoopcast_frames/Anna_and_the_Apocalypse_2017.jpg",
    answer: "ANNA AND THE APOCALYPSE",
    year: "2017",
    tag: "classic"
  },
  {
    id: "f_2649",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599009/scoopcast_frames/Two_Lovers_2008.jpg",
    answer: "TWO LOVERS",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_2650",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598039/scoopcast_frames/No_One_Will_Save_You_2023.jpg",
    answer: "NO ONE WILL SAVE YOU",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2651",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588959/scoopcast_frames/Demons_1985.jpg",
    answer: "DEMONS",
    year: "1985",
    tag: "classic"
  },
  {
    id: "f_2652",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110624/scoopcast_frames/Christmas_Bloody_Christmas_2022.jpg",
    answer: "CHRISTMAS BLOODY CHRISTMAS",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2653",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110626/scoopcast_frames/The_Woman_King_2022.jpg",
    answer: "THE WOMAN KING",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2654",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598346/scoopcast_frames/The_Ox_Bow_Incident_1942.jpg",
    answer: "THE OX-BOW INCIDENT",
    year: "1942",
    tag: "classic"
  },
  {
    id: "f_2655",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110629/scoopcast_frames/The_Killer_1989_1989.jpg",
    answer: "THE KILLER (1989)",
    year: "1989",
    tag: "classic"
  },
  {
    id: "f_2656",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598002/scoopcast_frames/The_Night_House_2020.jpg",
    answer: "THE NIGHT HOUSE",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_2657",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110630/scoopcast_frames/The_Holdovers_2023.jpg",
    answer: "THE HOLDOVERS",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2658",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110632/scoopcast_frames/Test_Pattern_2019.jpg",
    answer: "TEST PATTERN",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_2659",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110633/scoopcast_frames/The_Iron_Claw_2023.jpg",
    answer: "THE IRON CLAW",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2660",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110635/scoopcast_frames/The_Banshees_of_Inisherin_2022.jpg",
    answer: "THE BANSHEES OF INISHERIN",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2661",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597733/scoopcast_frames/A_Star_Is_Born_1976_1976.jpg",
    answer: "A STAR IS BORN (1976)",
    year: "1976",
    tag: "classic"
  },
  {
    id: "f_2662",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110637/scoopcast_frames/The_Whale_2022.jpg",
    answer: "THE WHALE",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2663",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598109/scoopcast_frames/Hellraiser_Bloodline_1996.jpg",
    answer: "HELLRAISER: BLOODLINE",
    year: "1996",
    tag: "classic"
  },
  {
    id: "f_2664",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598107/scoopcast_frames/Master_of_the_House_1925.jpg",
    answer: "MASTER OF THE HOUSE",
    year: "1925",
    tag: "classic"
  },
  {
    id: "f_2665",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589318/scoopcast_frames/Life_Is_Sweet_1990.jpg",
    answer: "LIFE IS SWEET",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_2666",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110643/scoopcast_frames/The_Reckless_Moment_1949.jpg",
    answer: "THE RECKLESS MOMENT",
    year: "1949",
    tag: "classic"
  },
  {
    id: "f_2667",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110644/scoopcast_frames/A_Summers_Tale_1996.jpg",
    answer: "A SUMMER'S TALE",
    year: "1996",
    tag: "classic"
  },
  {
    id: "f_2668",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588052/scoopcast_frames/Out_of_the_Blue_1980.jpg",
    answer: "OUT OF THE BLUE",
    year: "1980",
    tag: "classic"
  },
  {
    id: "f_2669",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110649/scoopcast_frames/Last_Days_in_the_Desert_2015.jpg",
    answer: "LAST DAYS IN THE DESERT",
    year: "2015",
    tag: "classic"
  },
  {
    id: "f_2670",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110650/scoopcast_frames/Mandabi_1968.jpg",
    answer: "MANDABI",
    year: "1968",
    tag: "classic"
  },
  {
    id: "f_2671",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598764/scoopcast_frames/Decision_To_Leave_2022.jpg",
    answer: "DECISION TO LEAVE",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2672",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110651/scoopcast_frames/Io_Capitano_2023.jpg",
    answer: "IO CAPITANO",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2673",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110653/scoopcast_frames/Wildcat_2023.jpg",
    answer: "WILDCAT",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2674",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597636/scoopcast_frames/Night_Teeth_2021.jpg",
    answer: "NIGHT TEETH",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2675",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598240/scoopcast_frames/Evil_Dead_Trap_2020.jpg",
    answer: "EVIL DEAD TRAP",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_2676",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589253/scoopcast_frames/The_Thin_Man_1934.jpg",
    answer: "THE THIN MAN",
    year: "1934",
    tag: "classic"
  },
  {
    id: "f_2677",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110658/scoopcast_frames/The_Invisible_Man_2020_2020.jpg",
    answer: "THE INVISIBLE MAN (2020)",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_2678",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597633/scoopcast_frames/Talk_To_Me_2022.jpg",
    answer: "TALK TO ME",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2679",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110660/scoopcast_frames/The_Grand_Duel_1972.jpg",
    answer: "THE GRAND DUEL",
    year: "1972",
    tag: "classic"
  },
  {
    id: "f_2680",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110662/scoopcast_frames/Shivers_1975.jpg",
    answer: "SHIVERS",
    year: "1975",
    tag: "classic"
  },
  {
    id: "f_2681",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110663/scoopcast_frames/A_Journey_to_the_Beginning_of_Time_1955.jpg",
    answer: "A JOURNEY TO THE BEGINNING OF TIME",
    year: "1955",
    tag: "classic"
  },
  {
    id: "f_2682",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598898/scoopcast_frames/Universal_Soldier_Regeneration_2009.jpg",
    answer: "UNIVERSAL SOLDIER: REGENERATION",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_2683",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110664/scoopcast_frames/Knock_at_the_Cabin_2023.jpg",
    answer: "KNOCK AT THE CABIN",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2684",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597434/scoopcast_frames/The_Ugly_Stepsister_2025.jpg",
    answer: "THE UGLY STEPSISTER",
    year: "2025",
    tag: "new"
  },
  {
    id: "f_2685",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110668/scoopcast_frames/Godzilla_Minus_One_2023.jpg",
    answer: "GODZILLA MINUS ONE",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2686",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110669/scoopcast_frames/Introduction_2021.jpg",
    answer: "INTRODUCTION",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2687",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110669/scoopcast_frames/Chevalier_2015.jpg",
    answer: "CHEVALIER",
    year: "2015",
    tag: "classic"
  },
  {
    id: "f_2688",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110670/scoopcast_frames/Altered_States_1980.jpg",
    answer: "ALTERED STATES",
    year: "1980",
    tag: "classic"
  },
  {
    id: "f_2689",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110671/scoopcast_frames/Girlfight_2000.jpg",
    answer: "GIRLFIGHT",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_2690",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110672/scoopcast_frames/Hellraiser_III_Hell_on_Earth_1992.jpg",
    answer: "HELLRAISER III: HELL ON EARTH",
    year: "1992",
    tag: "classic"
  },
  {
    id: "f_2691",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598152/scoopcast_frames/The_Nameless_1999.jpg",
    answer: "THE NAMELESS",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_2692",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597404/scoopcast_frames/The_Divine_Fury_2019.jpg",
    answer: "THE DIVINE FURY",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_2693",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110676/scoopcast_frames/Bliss_2021_2021.jpg",
    answer: "BLISS (2021)",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2694",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589200/scoopcast_frames/The_Ruins_2008.jpg",
    answer: "THE RUINS",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_2695",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110677/scoopcast_frames/Tank_Girl_1995.jpg",
    answer: "TANK GIRL",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_2696",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597580/scoopcast_frames/Men_2022.jpg",
    answer: "MEN",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2697",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110679/scoopcast_frames/Mississippi_Masala_1991.jpg",
    answer: "MISSISSIPPI MASALA",
    year: "1991",
    tag: "classic"
  },
  {
    id: "f_2698",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110680/scoopcast_frames/Stopmotion_2023.jpg",
    answer: "STOPMOTION",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2699",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110683/scoopcast_frames/The_Set_Up_1949.jpg",
    answer: "THE SET-UP",
    year: "1949",
    tag: "classic"
  },
  {
    id: "f_2700",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110684/scoopcast_frames/Anna_2019.jpg",
    answer: "ANNA",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_2701",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110687/scoopcast_frames/The_Chaser_2008.jpg",
    answer: "THE CHASER",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_2702",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110688/scoopcast_frames/Lingua_Franca_2019.jpg",
    answer: "LINGUA FRANCA",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_2703",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597703/scoopcast_frames/Through_The_Olive_Trees_1994.jpg",
    answer: "THROUGH THE OLIVE TREES",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_2704",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110688/scoopcast_frames/Intrusion_2021.jpg",
    answer: "INTRUSION",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2705",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110690/scoopcast_frames/Monkey_Man_2024.jpg",
    answer: "MONKEY MAN",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2706",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598052/scoopcast_frames/Coup_De_Torchon_1981.jpg",
    answer: "COUP DE TORCHON",
    year: "1981",
    tag: "classic"
  },
  {
    id: "f_2707",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110693/scoopcast_frames/In_The_House_2012.jpg",
    answer: "IN THE HOUSE",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_2708",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588007/scoopcast_frames/Hotel_Monterey_1973.jpg",
    answer: "HOTEL MONTEREY",
    year: "1973",
    tag: "classic"
  },
  {
    id: "f_2709",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110694/scoopcast_frames/Nope_2022.jpg",
    answer: "NOPE",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2710",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794110695/scoopcast_frames/On_Dangerous_Ground_1951.jpg",
    answer: "ON DANGEROUS GROUND",
    year: "1951",
    tag: "classic"
  },
  {
    id: "f_2711",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597368/scoopcast_frames/The_Wonderful_Story_of_Henry_Sugar_2023.jpg",
    answer: "THE WONDERFUL STORY OF HENRY SUGAR",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2712",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794148930/scoopcast_frames/Boy_Kills_World_2023.jpg",
    answer: "BOY KILLS WORLD",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2713",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598159/scoopcast_frames/The_Twentieth_Century_2019.jpg",
    answer: "THE TWENTIETH CENTURY",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_2714",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598401/scoopcast_frames/The_Killers_1946.jpg",
    answer: "THE KILLERS",
    year: "1946",
    tag: "classic"
  },
  {
    id: "f_2715",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794148950/scoopcast_frames/House_of_Gucci_2021.jpg",
    answer: "HOUSE OF GUCCI",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2716",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794148956/scoopcast_frames/As_In_Heaven_2021.jpg",
    answer: "AS IN HEAVEN",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2717",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794148967/scoopcast_frames/Never_Say_Never_Again_1983.jpg",
    answer: "NEVER SAY NEVER AGAIN",
    year: "1983",
    tag: "classic"
  },
  {
    id: "f_2718",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794148968/scoopcast_frames/Malum_2023.jpg",
    answer: "MALUM",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2719",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794148973/scoopcast_frames/You_Only_Live_Twice_1967.jpg",
    answer: "YOU ONLY LIVE TWICE",
    year: "1967",
    tag: "classic"
  },
  {
    id: "f_2720",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589306/scoopcast_frames/Last_Action_Hero_1993.jpg",
    answer: "LAST ACTION HERO",
    year: "1993",
    tag: "classic"
  },
  {
    id: "f_2721",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794148977/scoopcast_frames/In_My_Mothers_Skin_2023.jpg",
    answer: "IN MY MOTHER'S SKIN",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2722",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794148978/scoopcast_frames/The_Rat_Catcher_2023.jpg",
    answer: "THE RAT CATCHER",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2723",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794148979/scoopcast_frames/Spermworld_2024.jpg",
    answer: "SPERMWORLD",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2724",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794148980/scoopcast_frames/Darkman_1990.jpg",
    answer: "DARKMAN",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_2725",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794148982/scoopcast_frames/Planet_Terror_2007.jpg",
    answer: "PLANET TERROR",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_2726",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794148983/scoopcast_frames/The_Frighteners_1996.jpg",
    answer: "THE FRIGHTENERS",
    year: "1996",
    tag: "classic"
  },
  {
    id: "f_2727",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794148985/scoopcast_frames/The_Deeper_You_Dig_2019.jpg",
    answer: "THE DEEPER YOU DIG",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_2728",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794148986/scoopcast_frames/She_Said_2022.jpg",
    answer: "SHE SAID",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2729",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794148988/scoopcast_frames/Inexorable_2021.jpg",
    answer: "INEXORABLE",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2730",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149040/scoopcast_frames/The_Last_Boy_Scout_1991.jpg",
    answer: "THE LAST BOY SCOUT",
    year: "1991",
    tag: "classic"
  },
  {
    id: "f_2731",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149042/scoopcast_frames/The_Doom_Generation_1995.jpg",
    answer: "THE DOOM GENERATION",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_2732",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149043/scoopcast_frames/The_Big_4_2022.jpg",
    answer: "THE BIG 4",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2733",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149046/scoopcast_frames/The_Card_Counter_2021.jpg",
    answer: "THE CARD COUNTER",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2734",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149049/scoopcast_frames/Giant_1956.jpg",
    answer: "GIANT",
    year: "1956",
    tag: "classic"
  },
  {
    id: "f_2735",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149051/scoopcast_frames/Trap_2024.jpg",
    answer: "TRAP",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2736",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149052/scoopcast_frames/The_Spider_Labyrinth_1988.jpg",
    answer: "THE SPIDER LABYRINTH",
    year: "1988",
    tag: "classic"
  },
  {
    id: "f_2737",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149053/scoopcast_frames/Alex_Wheatle_2020.jpg",
    answer: "ALEX WHEATLE",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_2738",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588846/scoopcast_frames/The_Harder_They_Fall_2021.jpg",
    answer: "THE HARDER THEY FALL",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2739",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149053/scoopcast_frames/Prospect_2018.jpg",
    answer: "PROSPECT",
    year: "2018",
    tag: "classic"
  },
  {
    id: "f_2740",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598171/scoopcast_frames/In_A_Violent_Nature_2024.jpg",
    answer: "IN A VIOLENT NATURE",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2741",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149054/scoopcast_frames/The_Weather_Man_2005.jpg",
    answer: "THE WEATHER MAN",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_2742",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149057/scoopcast_frames/Blue_Steel_1990.jpg",
    answer: "BLUE STEEL",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_2743",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790587633/scoopcast_frames/Larks_On_A_String_1969.jpg",
    answer: "LARKS ON A STRING",
    year: "1969",
    tag: "classic"
  },
  {
    id: "f_2744",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588848/scoopcast_frames/Amanda_2022.jpg",
    answer: "AMANDA",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2745",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149060/scoopcast_frames/The_Greatest_Hits_2024.jpg",
    answer: "THE GREATEST HITS",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2746",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149061/scoopcast_frames/Pain_and_Gain_2013.jpg",
    answer: "PAIN & GAIN",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_2747",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149062/scoopcast_frames/Monsieur_Hulots_Holiday_1953.jpg",
    answer: "MONSIEUR HULOT'S HOLIDAY",
    year: "1953",
    tag: "classic"
  },
  {
    id: "f_2748",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149064/scoopcast_frames/The_Girl_In_The_Spiders_Web_2018.jpg",
    answer: "THE GIRL IN THE SPIDER'S WEB",
    year: "2018",
    tag: "classic"
  },
  {
    id: "f_2749",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149064/scoopcast_frames/Black_Hawk_Down_2001.jpg",
    answer: "BLACK HAWK DOWN",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_2750",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149064/scoopcast_frames/Do_Not_Expect_Too_Much_from_the_End_of_the_World_2023.jpg",
    answer: "DO NOT EXPECT TOO MUCH FROM THE END OF THE WORLD",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2751",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149067/scoopcast_frames/Saw_X_2023.jpg",
    answer: "SAW X",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2752",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598519/scoopcast_frames/El_Chicano_2018.jpg",
    answer: "EL CHICANO",
    year: "2018",
    tag: "classic"
  },
  {
    id: "f_2753",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149068/scoopcast_frames/The_Invasion_2007.jpg",
    answer: "THE INVASION",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_2754",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598293/scoopcast_frames/Orgasmo_1969.jpg",
    answer: "ORGASMO",
    year: "1969",
    tag: "classic"
  },
  {
    id: "f_2755",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597874/scoopcast_frames/The_Mimic_2017.jpg",
    answer: "THE MIMIC",
    year: "2017",
    tag: "classic"
  },
  {
    id: "f_2756",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149073/scoopcast_frames/Avatar_The_Way_of_Water_2022.jpg",
    answer: "AVATAR: THE WAY OF WATER",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2757",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598048/scoopcast_frames/Murder_By_Contract_1958.jpg",
    answer: "MURDER BY CONTRACT",
    year: "1958",
    tag: "classic"
  },
  {
    id: "f_2758",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597943/scoopcast_frames/The_Greatest_Showman_2017.jpg",
    answer: "THE GREATEST SHOWMAN",
    year: "2017",
    tag: "classic"
  },
  {
    id: "f_2759",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598419/scoopcast_frames/The_Good_The_Bad_The_Weird_2008.jpg",
    answer: "THE GOOD THE BAD THE WEIRD",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_2760",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149079/scoopcast_frames/Inside_2007_2007.jpg",
    answer: "INSIDE (2007)",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_2761",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597666/scoopcast_frames/La_Llorona_2019.jpg",
    answer: "LA LLORONA",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_2762",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149083/scoopcast_frames/The_Mask_1994.jpg",
    answer: "THE MASK",
    year: "1994",
    tag: "classic"
  },
  {
    id: "f_2763",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149084/scoopcast_frames/Dream_Scenario_2023.jpg",
    answer: "DREAM SCENARIO",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2764",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149087/scoopcast_frames/Eileen_2023.jpg",
    answer: "EILEEN",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2765",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149087/scoopcast_frames/T%C3%A1r_2022.jpg",
    answer: "TÁR",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2766",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597394/scoopcast_frames/Goodbye_Dragon_Inn_2003.jpg",
    answer: "GOODBYE, DRAGON INN",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_2767",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598592/scoopcast_frames/Neptune_Frost_2021.jpg",
    answer: "NEPTUNE FROST",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2768",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149090/scoopcast_frames/Major_Dundee_1965.jpg",
    answer: "MAJOR DUNDEE",
    year: "1965",
    tag: "classic"
  },
  {
    id: "f_2769",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588292/scoopcast_frames/Starve_Acre_2023.jpg",
    answer: "STARVE ACRE",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2770",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597374/scoopcast_frames/Wendell_and_Wild_2022.jpg",
    answer: "WENDELL & WILD",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2771",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597518/scoopcast_frames/The_Sect_1991.jpg",
    answer: "THE SECT",
    year: "1991",
    tag: "classic"
  },
  {
    id: "f_2772",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598103/scoopcast_frames/Suzhou_River_2000.jpg",
    answer: "SUZHOU RIVER",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_2773",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597799/scoopcast_frames/Parallel_Mothers_2021.jpg",
    answer: "PARALLEL MOTHERS",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2774",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149095/scoopcast_frames/Macbeth_1971_1971.jpg",
    answer: "MACBETH (1971)",
    year: "1971",
    tag: "classic"
  },
  {
    id: "f_2775",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597853/scoopcast_frames/Passing_2021.jpg",
    answer: "PASSING",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2776",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149101/scoopcast_frames/A_Generation_1955.jpg",
    answer: "A GENERATION",
    year: "1955",
    tag: "classic"
  },
  {
    id: "f_2777",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589072/scoopcast_frames/Barbie_2023.jpg",
    answer: "BARBIE",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2778",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149102/scoopcast_frames/Water_For_Elephants_2011.jpg",
    answer: "WATER FOR ELEPHANTS",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_2779",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149102/scoopcast_frames/Furiosa_2024.jpg",
    answer: "FURIOSA",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2780",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149104/scoopcast_frames/Elvis_2022.jpg",
    answer: "ELVIS",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2781",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149105/scoopcast_frames/The_Tales_of_Hoffmann_1951.jpg",
    answer: "THE TALES OF HOFFMANN",
    year: "1951",
    tag: "classic"
  },
  {
    id: "f_2782",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149106/scoopcast_frames/Reflection_in_a_Dead_Diamond_2025.jpg",
    answer: "REFLECTION IN A DEAD DIAMOND",
    year: "2025",
    tag: "new"
  },
  {
    id: "f_2783",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149106/scoopcast_frames/The_Spirit_2008.jpg",
    answer: "THE SPIRIT",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_2784",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598770/scoopcast_frames/Through_Fire_Water_and_Brass_Pipes_1968.jpg",
    answer: "THROUGH FIRE, WATER AND… BRASS PIPES",
    year: "1968",
    tag: "classic"
  },
  {
    id: "f_2785",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588842/scoopcast_frames/Phantom_of_the_Paradise_1974.jpg",
    answer: "PHANTOM OF THE PARADISE",
    year: "1974",
    tag: "classic"
  },
  {
    id: "f_2786",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149109/scoopcast_frames/Riddle_of_Fire_2023.jpg",
    answer: "RIDDLE OF FIRE",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2787",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597668/scoopcast_frames/Victims_of_Sin_1951.jpg",
    answer: "VICTIMS OF SIN",
    year: "1951",
    tag: "classic"
  },
  {
    id: "f_2788",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149110/scoopcast_frames/The_Machine_Girl_2008.jpg",
    answer: "THE MACHINE GIRL",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_2789",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149111/scoopcast_frames/Drive_My_Car_2021.jpg",
    answer: "DRIVE MY CAR",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2790",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149113/scoopcast_frames/Vincent_Must_Die_2023.jpg",
    answer: "VINCENT MUST DIE",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2791",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149113/scoopcast_frames/Magic_Mikes_Last_Dance_2023.jpg",
    answer: "MAGIC MIKE'S LAST DANCE",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2792",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597978/scoopcast_frames/Saint_Omer_2022.jpg",
    answer: "SAINT OMER",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2793",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149115/scoopcast_frames/Ip_Man_2_2010.jpg",
    answer: "IP MAN 2",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_2794",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598467/scoopcast_frames/Letter_Never_Sent_1960.jpg",
    answer: "LETTER NEVER SENT",
    year: "1960",
    tag: "classic"
  },
  {
    id: "f_2795",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149118/scoopcast_frames/Jason_Goes_To_Hell_1993.jpg",
    answer: "JASON GOES TO HELL",
    year: "1993",
    tag: "classic"
  },
  {
    id: "f_2796",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149118/scoopcast_frames/Dungeons_and_Dragons_Honor_Among_Thieves_2023.jpg",
    answer: "DUNGEONS & DRAGONS: HONOR AMONG THIEVES",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2797",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149124/scoopcast_frames/Sometimes_I_Think_About_Dying_2023.jpg",
    answer: "SOMETIMES I THINK ABOUT DYING",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2798",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598838/scoopcast_frames/Earth_Mama_2023.jpg",
    answer: "EARTH MAMA",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2799",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149128/scoopcast_frames/Outland_1981.jpg",
    answer: "OUTLAND",
    year: "1981",
    tag: "classic"
  },
  {
    id: "f_2800",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149129/scoopcast_frames/His_Three_Daughters_2023.jpg",
    answer: "HIS THREE DAUGHTERS",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2801",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598236/scoopcast_frames/DOA_1949.jpg",
    answer: "D.O.A.",
    year: "1949",
    tag: "classic"
  },
  {
    id: "f_2802",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149130/scoopcast_frames/Mad_God_2021.jpg",
    answer: "MAD GOD",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2803",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597496/scoopcast_frames/Playtime_1967.jpg",
    answer: "PLAYTIME",
    year: "1967",
    tag: "classic"
  },
  {
    id: "f_2804",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149135/scoopcast_frames/Dance_Girl_Dance_1940.jpg",
    answer: "DANCE, GIRL, DANCE",
    year: "1940",
    tag: "classic"
  },
  {
    id: "f_2805",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149138/scoopcast_frames/Opera_1987.jpg",
    answer: "OPERA",
    year: "1987",
    tag: "classic"
  },
  {
    id: "f_2806",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149138/scoopcast_frames/Bad_Biology_2008.jpg",
    answer: "BAD BIOLOGY",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_2807",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598337/scoopcast_frames/Hundreds_of_Beavers_2022.jpg",
    answer: "HUNDREDS OF BEAVERS",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2808",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149141/scoopcast_frames/Mayday_2021.jpg",
    answer: "MAYDAY",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2809",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598228/scoopcast_frames/8_Women_2002.jpg",
    answer: "8 WOMEN",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_2810",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598830/scoopcast_frames/The_Mauritanian_2021.jpg",
    answer: "THE MAURITANIAN",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2811",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598535/scoopcast_frames/Silent_Night_2023.jpg",
    answer: "SILENT NIGHT",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2812",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598046/scoopcast_frames/The_Hunger_Games_The_Ballad_of_Songbirds_and_Snakes_2023.jpg",
    answer: "THE HUNGER GAMES: THE BALLAD OF SONGBIRDS & SNAKES",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2813",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149150/scoopcast_frames/Domain_2016.jpg",
    answer: "DOMAIN",
    year: "2016",
    tag: "classic"
  },
  {
    id: "f_2814",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149152/scoopcast_frames/The_Lovely_Bones_2009.jpg",
    answer: "THE LOVELY BONES",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_2815",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149154/scoopcast_frames/The_Adjuster_1991.jpg",
    answer: "THE ADJUSTER",
    year: "1991",
    tag: "classic"
  },
  {
    id: "f_2816",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149156/scoopcast_frames/Doubt_2008.jpg",
    answer: "DOUBT",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_2817",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149156/scoopcast_frames/Pacifiction_2022.jpg",
    answer: "PACIFICTION",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2818",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149157/scoopcast_frames/The_Beyond_1981.jpg",
    answer: "THE BEYOND",
    year: "1981",
    tag: "classic"
  },
  {
    id: "f_2819",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589197/scoopcast_frames/Come_and_See_1985.jpg",
    answer: "COME AND SEE",
    year: "1985",
    tag: "classic"
  },
  {
    id: "f_2820",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588253/scoopcast_frames/Le_Samoura%C3%AF_1967.jpg",
    answer: "LE SAMOURAÏ",
    year: "1967",
    tag: "classic"
  },
  {
    id: "f_2821",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589427/scoopcast_frames/The_Texas_Chainsaw_Massacre_2003.jpg",
    answer: "THE TEXAS CHAINSAW MASSACRE",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_2822",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149164/scoopcast_frames/I_Wake_Up_Screaming_1941.jpg",
    answer: "I WAKE UP SCREAMING",
    year: "1941",
    tag: "classic"
  },
  {
    id: "f_2823",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149164/scoopcast_frames/Menace_II_Society_1993.jpg",
    answer: "MENACE II SOCIETY",
    year: "1993",
    tag: "classic"
  },
  {
    id: "f_2824",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589473/scoopcast_frames/Nostalghia_1983.jpg",
    answer: "NOSTALGHIA",
    year: "1983",
    tag: "classic"
  },
  {
    id: "f_2825",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149167/scoopcast_frames/Wonka_2023.jpg",
    answer: "WONKA",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2826",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598535/scoopcast_frames/Moonraker_1979.jpg",
    answer: "MOONRAKER",
    year: "1979",
    tag: "classic"
  },
  {
    id: "f_2827",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588829/scoopcast_frames/The_Magnificent_Seven_2016_2016.jpg",
    answer: "THE MAGNIFICENT SEVEN (2016)",
    year: "2016",
    tag: "classic"
  },
  {
    id: "f_2828",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597684/scoopcast_frames/On_Her_Majestys_Secret_Service_1969.jpg",
    answer: "ON HER MAJESTY'S SECRET SERVICE",
    year: "1969",
    tag: "classic"
  },
  {
    id: "f_2829",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149170/scoopcast_frames/The_Postman_Always_Rings_Twice_1981_1981.jpg",
    answer: "THE POSTMAN ALWAYS RINGS TWICE (1981)",
    year: "1981",
    tag: "classic"
  },
  {
    id: "f_2830",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598246/scoopcast_frames/Close_Up_1990.jpg",
    answer: "CLOSE-UP",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_2831",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598726/scoopcast_frames/Il_Boom_1963.jpg",
    answer: "IL BOOM",
    year: "1963",
    tag: "classic"
  },
  {
    id: "f_2832",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598169/scoopcast_frames/Our_Sunhi_2013.jpg",
    answer: "OUR SUNHI",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_2833",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149174/scoopcast_frames/Subconscious_Cruelty_2000.jpg",
    answer: "SUBCONSCIOUS CRUELTY",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_2834",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588136/scoopcast_frames/Taste_of_Cherry_1997.jpg",
    answer: "TASTE OF CHERRY",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_2835",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598696/scoopcast_frames/Zigeunerweisen_1980.jpg",
    answer: "ZIGEUNERWEISEN",
    year: "1980",
    tag: "classic"
  },
  {
    id: "f_2836",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597800/scoopcast_frames/Awaken_2018.jpg",
    answer: "AWAKEN",
    year: "2018",
    tag: "classic"
  },
  {
    id: "f_2837",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589428/scoopcast_frames/The_Worst_Person_in_the_World_2021.jpg",
    answer: "THE WORST PERSON IN THE WORLD",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2838",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598827/scoopcast_frames/Christ_Stopped_at_Eboli_1979.jpg",
    answer: "CHRIST STOPPED AT EBOLI",
    year: "1979",
    tag: "classic"
  },
  {
    id: "f_2839",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598773/scoopcast_frames/Anon_2018.jpg",
    answer: "ANON",
    year: "2018",
    tag: "classic"
  },
  {
    id: "f_2840",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597996/scoopcast_frames/Club_Zero_2023.jpg",
    answer: "CLUB ZERO",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2841",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149181/scoopcast_frames/Linoleum_2022.jpg",
    answer: "LINOLEUM",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2842",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149181/scoopcast_frames/Diamonds_Are_Forever_1971.jpg",
    answer: "DIAMONDS ARE FOREVER",
    year: "1971",
    tag: "classic"
  },
  {
    id: "f_2843",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149181/scoopcast_frames/The_Last_Stop_in_Yuma_County_2023.jpg",
    answer: "THE LAST STOP IN YUMA COUNTY",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2844",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149182/scoopcast_frames/Rebel_Ridge_2024.jpg",
    answer: "REBEL RIDGE",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2845",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598893/scoopcast_frames/Demons_2_1986.jpg",
    answer: "DEMONS 2",
    year: "1986",
    tag: "classic"
  },
  {
    id: "f_2846",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599070/scoopcast_frames/Microhabitat_2017.jpg",
    answer: "MICROHABITAT",
    year: "2017",
    tag: "classic"
  },
  {
    id: "f_2847",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597873/scoopcast_frames/Hellbound_Hellraiser_II_1988.jpg",
    answer: "HELLBOUND: HELLRAISER II",
    year: "1988",
    tag: "classic"
  },
  {
    id: "f_2848",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589131/scoopcast_frames/Leave_The_World_Behind_2023.jpg",
    answer: "LEAVE THE WORLD BEHIND",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2849",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588885/scoopcast_frames/The_Others_2001.jpg",
    answer: "THE OTHERS",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_2850",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149194/scoopcast_frames/Meanwhile_On_Earth_2024.jpg",
    answer: "MEANWHILE ON EARTH",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2851",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598780/scoopcast_frames/The_Night_Comes_for_Us_2018.jpg",
    answer: "THE NIGHT COMES FOR US",
    year: "2018",
    tag: "classic"
  },
  {
    id: "f_2852",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588901/scoopcast_frames/Hellraiser_Revelations_2011.jpg",
    answer: "HELLRAISER: REVELATIONS",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_2853",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149198/scoopcast_frames/Cuckoo_2024.jpg",
    answer: "CUCKOO",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2854",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149201/scoopcast_frames/The_Menu_2022.jpg",
    answer: "THE MENU",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2855",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149201/scoopcast_frames/Barking_Dogs_Never_Bite_2000.jpg",
    answer: "BARKING DOGS NEVER BITE",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_2856",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149207/scoopcast_frames/Still_Walking_2008.jpg",
    answer: "STILL WALKING",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_2857",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149208/scoopcast_frames/The_Cat_In_The_Hat_2003.jpg",
    answer: "THE CAT IN THE HAT",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_2858",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149209/scoopcast_frames/Fair_Play_2023.jpg",
    answer: "FAIR PLAY",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2859",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149211/scoopcast_frames/Kandisha_2020.jpg",
    answer: "KANDISHA",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_2860",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597395/scoopcast_frames/Pedro_P%C3%A1ramo_2024.jpg",
    answer: "PEDRO PÁRAMO",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2861",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598296/scoopcast_frames/Harakiri_1962.jpg",
    answer: "HARAKIRI",
    year: "1962",
    tag: "classic"
  },
  {
    id: "f_2862",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597757/scoopcast_frames/Mon_Oncle_1958.jpg",
    answer: "MON ONCLE",
    year: "1958",
    tag: "classic"
  },
  {
    id: "f_2863",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149217/scoopcast_frames/The_Flight_of_the_Phoenix_1965.jpg",
    answer: "THE FLIGHT OF THE PHOENIX",
    year: "1965",
    tag: "classic"
  },
  {
    id: "f_2864",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597461/scoopcast_frames/Guillermo_del_Toros_Pinocchio_2022.jpg",
    answer: "GUILLERMO DEL TORO'S PINOCCHIO",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2865",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149224/scoopcast_frames/How_The_Grinch_Stole_Christmas_2000.jpg",
    answer: "HOW THE GRINCH STOLE CHRISTMAS",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_2866",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149226/scoopcast_frames/Huesera_The_Bone_Woman_2022.jpg",
    answer: "HUESERA: THE BONE WOMAN",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2867",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149228/scoopcast_frames/Shirley_2020.jpg",
    answer: "SHIRLEY",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_2868",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149232/scoopcast_frames/Come_Play_2020.jpg",
    answer: "COME PLAY",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_2869",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149231/scoopcast_frames/She_Came_To_Me_2023.jpg",
    answer: "SHE CAME TO ME",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2870",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598419/scoopcast_frames/State_of_Siege_1972.jpg",
    answer: "STATE OF SIEGE",
    year: "1972",
    tag: "classic"
  },
  {
    id: "f_2871",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598298/scoopcast_frames/Malignant_2021.jpg",
    answer: "MALIGNANT",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2872",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597444/scoopcast_frames/Green_Inferno_2013.jpg",
    answer: "GREEN INFERNO",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_2873",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598768/scoopcast_frames/Maestro_2023.jpg",
    answer: "MAESTRO",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2874",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597356/scoopcast_frames/The_Eyes_of_Tammy_Faye_2021.jpg",
    answer: "THE EYES OF TAMMY FAYE",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2875",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149237/scoopcast_frames/The_Tarnished_Angels_1957.jpg",
    answer: "THE TARNISHED ANGELS",
    year: "1957",
    tag: "classic"
  },
  {
    id: "f_2876",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149238/scoopcast_frames/Charm_City_Kings_2020.jpg",
    answer: "CHARM CITY KINGS",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_2877",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149238/scoopcast_frames/Ip_Man_4_The_Finale_2019.jpg",
    answer: "IP MAN 4: THE FINALE",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_2878",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149239/scoopcast_frames/Snake_Eyes_1998.jpg",
    answer: "SNAKE EYES",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_2879",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149240/scoopcast_frames/The_Settlers_2023.jpg",
    answer: "THE SETTLERS",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2880",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790587750/scoopcast_frames/My_Sole_Desire_2022.jpg",
    answer: "MY SOLE DESIRE",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2881",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149242/scoopcast_frames/LaRoy_Texas_2023.jpg",
    answer: "LAROY, TEXAS",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2882",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149243/scoopcast_frames/Pearl_Harbour_2001.jpg",
    answer: "PEARL HARBOUR",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_2883",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149243/scoopcast_frames/Lisa_Frankenstein_2024.jpg",
    answer: "LISA FRANKENSTEIN",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2884",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149244/scoopcast_frames/Kajillionaire_2020.jpg",
    answer: "KAJILLIONAIRE",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_2885",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149244/scoopcast_frames/Something_In_The_Dirt_2022.jpg",
    answer: "SOMETHING IN THE DIRT",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2886",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599066/scoopcast_frames/Escape_From_New_York_1981.jpg",
    answer: "ESCAPE FROM NEW YORK",
    year: "1981",
    tag: "classic"
  },
  {
    id: "f_2887",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597365/scoopcast_frames/A_Haunting_In_Venice_2023.jpg",
    answer: "A HAUNTING IN VENICE",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2888",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149247/scoopcast_frames/Marlowe_2022.jpg",
    answer: "MARLOWE",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2889",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589424/scoopcast_frames/City_of_the_Living_Dead_1980.jpg",
    answer: "CITY OF THE LIVING DEAD",
    year: "1980",
    tag: "classic"
  },
  {
    id: "f_2890",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588827/scoopcast_frames/Infernal_Affairs_2002.jpg",
    answer: "INFERNAL AFFAIRS",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_2891",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597550/scoopcast_frames/High_Noon_1952.jpg",
    answer: "HIGH NOON",
    year: "1952",
    tag: "classic"
  },
  {
    id: "f_2892",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149251/scoopcast_frames/Empire_Records_1995.jpg",
    answer: "EMPIRE RECORDS",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_2893",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149254/scoopcast_frames/Autumn_Tale_1998.jpg",
    answer: "AUTUMN TALE",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_2894",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149255/scoopcast_frames/Abigail_2024.jpg",
    answer: "ABIGAIL",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2895",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149255/scoopcast_frames/Walk_Up_2022.jpg",
    answer: "WALK UP",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2896",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598589/scoopcast_frames/Mountains_of_the_Moon_1990.jpg",
    answer: "MOUNTAINS OF THE MOON",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_2897",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598327/scoopcast_frames/Radioactive_2019.jpg",
    answer: "RADIOACTIVE",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_2898",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597512/scoopcast_frames/Dead_Men_Dont_Wear_Plaid_1982.jpg",
    answer: "DEAD MEN DON'T WEAR PLAID",
    year: "1982",
    tag: "classic"
  },
  {
    id: "f_2899",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597982/scoopcast_frames/Rabid_1977.jpg",
    answer: "RABID",
    year: "1977",
    tag: "classic"
  },
  {
    id: "f_2900",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149263/scoopcast_frames/The_Sky_Is_Everywhere_2022.jpg",
    answer: "THE SKY IS EVERYWHERE",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2901",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149266/scoopcast_frames/Humanist_Vampire_Seeking_Consenting_Suicidal_Person_2023.jpg",
    answer: "HUMANIST VAMPIRE SEEKING CONSENTING SUICIDAL PERSON",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2902",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149266/scoopcast_frames/Rosaline_2022.jpg",
    answer: "ROSALINE",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2903",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597995/scoopcast_frames/Duel_1971.jpg",
    answer: "DUEL",
    year: "1971",
    tag: "classic"
  },
  {
    id: "f_2904",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598594/scoopcast_frames/Violet_2021_2021.jpg",
    answer: "VIOLET (2021)",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2905",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598478/scoopcast_frames/BirthRebirth_2023.jpg",
    answer: "BIRTH/REBIRTH",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2906",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149272/scoopcast_frames/The_Bride_Wore_Black_1968.jpg",
    answer: "THE BRIDE WORE BLACK",
    year: "1968",
    tag: "classic"
  },
  {
    id: "f_2907",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149273/scoopcast_frames/Nanny_2022.jpg",
    answer: "NANNY",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2908",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597624/scoopcast_frames/Drive_Away_Dykes_2024.jpg",
    answer: "DRIVE-AWAY DYKES",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2909",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598468/scoopcast_frames/Psychokinesis_2018.jpg",
    answer: "PSYCHOKINESIS",
    year: "2018",
    tag: "classic"
  },
  {
    id: "f_2910",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598184/scoopcast_frames/Highlander_II_The_Quickening_1991.jpg",
    answer: "HIGHLANDER II: THE QUICKENING",
    year: "1991",
    tag: "classic"
  },
  {
    id: "f_2911",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598113/scoopcast_frames/Hellraiser_Hellworld_2005.jpg",
    answer: "HELLRAISER: HELLWORLD",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_2912",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149277/scoopcast_frames/Invention_For_Destruction_1958.jpg",
    answer: "INVENTION FOR DESTRUCTION",
    year: "1958",
    tag: "classic"
  },
  {
    id: "f_2913",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598775/scoopcast_frames/The_Unknown_Country_2022.jpg",
    answer: "THE UNKNOWN COUNTRY",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2914",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149279/scoopcast_frames/The_Life_and_Death_of_Colonel_Blimp_1943.jpg",
    answer: "THE LIFE AND DEATH OF COLONEL BLIMP",
    year: "1943",
    tag: "classic"
  },
  {
    id: "f_2915",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149282/scoopcast_frames/Songs_For_A_Sloth_2021.jpg",
    answer: "SONGS FOR A SLOTH",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2916",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597986/scoopcast_frames/The_Count_of_Monte_Cristo_2024.jpg",
    answer: "THE COUNT OF MONTE-CRISTO",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2917",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149285/scoopcast_frames/3_Godfathers_1948.jpg",
    answer: "3 GODFATHERS",
    year: "1948",
    tag: "classic"
  },
  {
    id: "f_2918",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149287/scoopcast_frames/Great_Expectations_1946_1946.jpg",
    answer: "GREAT EXPECTATIONS (1946)",
    year: "1946",
    tag: "classic"
  },
  {
    id: "f_2919",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149287/scoopcast_frames/Aftersun_2022.jpg",
    answer: "AFTERSUN",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2920",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149288/scoopcast_frames/Intruder_2020.jpg",
    answer: "INTRUDER",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_2921",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597626/scoopcast_frames/Moonrise_1948.jpg",
    answer: "MOONRISE",
    year: "1948",
    tag: "classic"
  },
  {
    id: "f_2922",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597463/scoopcast_frames/Project_Wolf_Hunting_2022.jpg",
    answer: "PROJECT WOLF HUNTING",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2923",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149290/scoopcast_frames/Kubi_2023.jpg",
    answer: "KUBI",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2924",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149291/scoopcast_frames/Universal_Soldier_1992.jpg",
    answer: "UNIVERSAL SOLDIER",
    year: "1992",
    tag: "classic"
  },
  {
    id: "f_2925",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149292/scoopcast_frames/The_Strange_Love_of_Martha_Ivers_1946.jpg",
    answer: "THE STRANGE LOVE OF MARTHA IVERS",
    year: "1946",
    tag: "classic"
  },
  {
    id: "f_2926",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149296/scoopcast_frames/Causeway_2022.jpg",
    answer: "CAUSEWAY",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2927",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149296/scoopcast_frames/Under_The_Sand_2000.jpg",
    answer: "UNDER THE SAND",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_2928",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598706/scoopcast_frames/Crimson_Tide_1995.jpg",
    answer: "CRIMSON TIDE",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_2929",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598894/scoopcast_frames/Conan_The_Barbarian_1982.jpg",
    answer: "CONAN THE BARBARIAN",
    year: "1982",
    tag: "classic"
  },
  {
    id: "f_2930",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149310/scoopcast_frames/Cat_People_1942.jpg",
    answer: "CAT PEOPLE",
    year: "1942",
    tag: "classic"
  },
  {
    id: "f_2931",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597938/scoopcast_frames/The_Souvenir_2019.jpg",
    answer: "THE SOUVENIR",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_2932",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598397/scoopcast_frames/Chicken_With_Plums_2011.jpg",
    answer: "CHICKEN WITH PLUMS",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_2933",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597646/scoopcast_frames/Reprise_2006.jpg",
    answer: "REPRISE",
    year: "2006",
    tag: "classic"
  },
  {
    id: "f_2934",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149316/scoopcast_frames/Point_Blank_1967.jpg",
    answer: "POINT BLANK",
    year: "1967",
    tag: "classic"
  },
  {
    id: "f_2935",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149321/scoopcast_frames/Bio_Zombie_1998.jpg",
    answer: "BIO-ZOMBIE",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_2936",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598400/scoopcast_frames/Imitation_of_Life_1959.jpg",
    answer: "IMITATION OF LIFE",
    year: "1959",
    tag: "classic"
  },
  {
    id: "f_2937",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597744/scoopcast_frames/The_Dark_Mirror_1946.jpg",
    answer: "THE DARK MIRROR",
    year: "1946",
    tag: "classic"
  },
  {
    id: "f_2938",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149326/scoopcast_frames/A_Fantastic_Woman_2026.jpg",
    answer: "A FANTASTIC WOMAN",
    year: "2026",
    tag: "new"
  },
  {
    id: "f_2939",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149329/scoopcast_frames/Something_Wild_1961_1961.jpg",
    answer: "SOMETHING WILD (1961)",
    year: "1961",
    tag: "classic"
  },
  {
    id: "f_2940",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149332/scoopcast_frames/Hackers_1995.jpg",
    answer: "HACKERS",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_2941",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597674/scoopcast_frames/Master_Z_The_Ip_Man_Legacy_2018.jpg",
    answer: "MASTER Z: THE IP MAN LEGACY",
    year: "2018",
    tag: "classic"
  },
  {
    id: "f_2942",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149336/scoopcast_frames/Your_Name_2016.jpg",
    answer: "YOUR NAME.",
    year: "2016",
    tag: "classic"
  },
  {
    id: "f_2943",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589204/scoopcast_frames/You_Are_Not_My_Mother_2021.jpg",
    answer: "YOU ARE NOT MY MOTHER",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2944",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149336/scoopcast_frames/Andrei_Rublev_1966.jpg",
    answer: "ANDREI RUBLEV",
    year: "1966",
    tag: "classic"
  },
  {
    id: "f_2945",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149341/scoopcast_frames/The_Four_Musketeers_1974.jpg",
    answer: "THE FOUR MUSKETEERS",
    year: "1974",
    tag: "classic"
  },
  {
    id: "f_2946",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149342/scoopcast_frames/Glass_2019.jpg",
    answer: "GLASS",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_2947",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597403/scoopcast_frames/The_House_That_Screamed_1969.jpg",
    answer: "THE HOUSE THAT SCREAMED",
    year: "1969",
    tag: "classic"
  },
  {
    id: "f_2948",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589420/scoopcast_frames/Outside_Satan_2011.jpg",
    answer: "OUTSIDE SATAN",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_2949",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149346/scoopcast_frames/Foreign_Correspondent_1940.jpg",
    answer: "FOREIGN CORRESPONDENT",
    year: "1940",
    tag: "classic"
  },
  {
    id: "f_2950",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149347/scoopcast_frames/Bleeder_1999.jpg",
    answer: "BLEEDER",
    year: "1999",
    tag: "classic"
  },
  {
    id: "f_2951",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149347/scoopcast_frames/When_Evil_Lurks_2023.jpg",
    answer: "WHEN EVIL LURKS",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2952",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149347/scoopcast_frames/The_Naked_City_1948.jpg",
    answer: "THE NAKED CITY",
    year: "1948",
    tag: "classic"
  },
  {
    id: "f_2953",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589371/scoopcast_frames/The_Duellists_1977.jpg",
    answer: "THE DUELLISTS",
    year: "1977",
    tag: "classic"
  },
  {
    id: "f_2954",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149349/scoopcast_frames/The_Last_Voyage_of_the_Demeter_2023.jpg",
    answer: "THE LAST VOYAGE OF THE DEMETER",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2955",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598583/scoopcast_frames/Ballerina_2023.jpg",
    answer: "BALLERINA",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2956",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597522/scoopcast_frames/Diabolique_1955.jpg",
    answer: "DIABOLIQUE",
    year: "1955",
    tag: "classic"
  },
  {
    id: "f_2957",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149356/scoopcast_frames/A_Room_With_A_View_1985.jpg",
    answer: "A ROOM WITH A VIEW",
    year: "1985",
    tag: "classic"
  },
  {
    id: "f_2958",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598712/scoopcast_frames/GoldenEye_1995.jpg",
    answer: "GOLDENEYE",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_2959",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149359/scoopcast_frames/Scream_2022_2022.jpg",
    answer: "SCREAM (2022)",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2960",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597513/scoopcast_frames/House_of_Games_1987.jpg",
    answer: "HOUSE OF GAMES",
    year: "1987",
    tag: "classic"
  },
  {
    id: "f_2961",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149362/scoopcast_frames/Crimes_of_the_Future_2022.jpg",
    answer: "CRIMES OF THE FUTURE",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2962",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598157/scoopcast_frames/The_39_Steps_1935.jpg",
    answer: "THE 39 STEPS",
    year: "1935",
    tag: "classic"
  },
  {
    id: "f_2963",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598599/scoopcast_frames/Nitram_2021.jpg",
    answer: "NITRAM",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2964",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149367/scoopcast_frames/Celine_and_Julie_Go_Boating_1974.jpg",
    answer: "CELINE AND JULIE GO BOATING",
    year: "1974",
    tag: "classic"
  },
  {
    id: "f_2965",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598510/scoopcast_frames/We_Grown_Now_2023.jpg",
    answer: "WE GROWN NOW",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2966",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149387/scoopcast_frames/The_Island_2005.jpg",
    answer: "THE ISLAND",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_2967",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149388/scoopcast_frames/King_and_Country_1964.jpg",
    answer: "KING & COUNTRY",
    year: "1964",
    tag: "classic"
  },
  {
    id: "f_2968",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149391/scoopcast_frames/Bacurau_2019.jpg",
    answer: "BACURAU",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_2969",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588911/scoopcast_frames/One_And_Four_2021.jpg",
    answer: "ONE AND FOUR",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2970",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149395/scoopcast_frames/Memoirs_of_a_Geisha_2005.jpg",
    answer: "MEMOIRS OF A GEISHA",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_2971",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149397/scoopcast_frames/The_Creator_2023.jpg",
    answer: "THE CREATOR",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_2972",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149398/scoopcast_frames/Last_Night_in_Soho_2021.jpg",
    answer: "LAST NIGHT IN SOHO",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2973",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149399/scoopcast_frames/Bardo_False_Chronicle_of_a_Handful_of_Truths_2022.jpg",
    answer: "BARDO: FALSE CHRONICLE OF A HANDFUL OF TRUTHS",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2974",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149401/scoopcast_frames/Branded_To_Kill_1967.jpg",
    answer: "BRANDED TO KILL",
    year: "1967",
    tag: "classic"
  },
  {
    id: "f_2975",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597925/scoopcast_frames/Earwig_2021.jpg",
    answer: "EARWIG",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2976",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149404/scoopcast_frames/Terrified_2017.jpg",
    answer: "TERRIFIED",
    year: "2017",
    tag: "classic"
  },
  {
    id: "f_2977",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598647/scoopcast_frames/The_Decameron_1971.jpg",
    answer: "THE DECAMERON",
    year: "1971",
    tag: "classic"
  },
  {
    id: "f_2978",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149409/scoopcast_frames/Barbarian_2022.jpg",
    answer: "BARBARIAN",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2979",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597696/scoopcast_frames/The_Ritual_2017.jpg",
    answer: "THE RITUAL",
    year: "2017",
    tag: "classic"
  },
  {
    id: "f_2980",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588808/scoopcast_frames/Bigger_Than_Life_1956.jpg",
    answer: "BIGGER THAN LIFE",
    year: "1956",
    tag: "classic"
  },
  {
    id: "f_2981",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149414/scoopcast_frames/Universal_Soldier_Day_of_Reckoning_2012.jpg",
    answer: "UNIVERSAL SOLDIER: DAY OF RECKONING",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_2982",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149414/scoopcast_frames/The_Black_Phone_2021.jpg",
    answer: "THE BLACK PHONE",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2983",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598058/scoopcast_frames/Were_All_Going_to_the_Worlds_Fair_2021.jpg",
    answer: "WE'RE ALL GOING TO THE WORLD'S FAIR",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2984",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598526/scoopcast_frames/A_Face_In_The_Crowd_1957.jpg",
    answer: "A FACE IN THE CROWD",
    year: "1957",
    tag: "classic"
  },
  {
    id: "f_2985",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149419/scoopcast_frames/Kimi_2022.jpg",
    answer: "KIMI",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2986",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149421/scoopcast_frames/The_Little_Mermaid_1989.jpg",
    answer: "THE LITTLE MERMAID",
    year: "1989",
    tag: "classic"
  },
  {
    id: "f_2987",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597632/scoopcast_frames/Godzilla_x_Kong_The_New_Empire_2024.jpg",
    answer: "GODZILLA X KONG: THE NEW EMPIRE",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_2988",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149422/scoopcast_frames/Close_2022.jpg",
    answer: "CLOSE",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2989",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597756/scoopcast_frames/Nightmare_Alley_2021.jpg",
    answer: "NIGHTMARE ALLEY",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2990",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149424/scoopcast_frames/Hidden_Away_2020.jpg",
    answer: "HIDDEN AWAY",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_2991",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149425/scoopcast_frames/Influencer_2022.jpg",
    answer: "INFLUENCER",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_2992",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149426/scoopcast_frames/The_Killing_of_a_Chinese_Bookie_1976.jpg",
    answer: "THE KILLING OF A CHINESE BOOKIE",
    year: "1976",
    tag: "classic"
  },
  {
    id: "f_2993",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598699/scoopcast_frames/Wanted_2008.jpg",
    answer: "WANTED",
    year: "2008",
    tag: "classic"
  },
  {
    id: "f_2994",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149427/scoopcast_frames/The_Rain_People_1969.jpg",
    answer: "THE RAIN PEOPLE",
    year: "1969",
    tag: "classic"
  },
  {
    id: "f_2995",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598225/scoopcast_frames/Comanche_Station_1960.jpg",
    answer: "COMANCHE STATION",
    year: "1960",
    tag: "classic"
  },
  {
    id: "f_2996",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149432/scoopcast_frames/Rift_2017.jpg",
    answer: "RIFT",
    year: "2017",
    tag: "classic"
  },
  {
    id: "f_2997",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597870/scoopcast_frames/Bo_Burnham_Inside_2021.jpg",
    answer: "BO BURNHAM: INSIDE",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2998",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149446/scoopcast_frames/Bergman_Island_2021.jpg",
    answer: "BERGMAN ISLAND",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_2999",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149447/scoopcast_frames/My_Policeman_2022.jpg",
    answer: "MY POLICEMAN",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_3000",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149447/scoopcast_frames/Paris_13th_District_2021.jpg",
    answer: "PARIS, 13TH DISTRICT",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_3001",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149448/scoopcast_frames/Out_of_Darkness_2022.jpg",
    answer: "OUT OF DARKNESS",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_3002",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588856/scoopcast_frames/Letter_From_An_Unknown_Woman_1948.jpg",
    answer: "LETTER FROM AN UNKNOWN WOMAN",
    year: "1948",
    tag: "classic"
  },
  {
    id: "f_3003",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149454/scoopcast_frames/The_Strawberry_Blonde_1941.jpg",
    answer: "THE STRAWBERRY BLONDE",
    year: "1941",
    tag: "classic"
  },
  {
    id: "f_3004",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149455/scoopcast_frames/The_Mad_Hatter_2021.jpg",
    answer: "THE MAD HATTER",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_3005",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149455/scoopcast_frames/Im_Thinking_of_Ending_Things_2020.jpg",
    answer: "I'M THINKING OF ENDING THINGS",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_3006",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149460/scoopcast_frames/Downfall_2004.jpg",
    answer: "DOWNFALL",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_3007",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598443/scoopcast_frames/4_months_3_Weeks_and_2_Days_2007.jpg",
    answer: "4 MONTHS, 3 WEEKS AND 2 DAYS",
    year: "2007",
    tag: "classic"
  },
  {
    id: "f_3008",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597991/scoopcast_frames/The_NeverEnding_Story_1984.jpg",
    answer: "THE NEVERENDING STORY",
    year: "1984",
    tag: "classic"
  },
  {
    id: "f_3009",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149461/scoopcast_frames/Point_Break_1991.jpg",
    answer: "POINT BREAK",
    year: "1991",
    tag: "classic"
  },
  {
    id: "f_3010",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598092/scoopcast_frames/The_Three_Musketeers_1973.jpg",
    answer: "THE THREE MUSKETEERS",
    year: "1973",
    tag: "classic"
  },
  {
    id: "f_3011",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149467/scoopcast_frames/Zola_2020.jpg",
    answer: "ZOLA",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_3012",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149468/scoopcast_frames/Touch_1997.jpg",
    answer: "TOUCH",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_3013",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588840/scoopcast_frames/The_Book_of_Eli_2010.jpg",
    answer: "THE BOOK OF ELI",
    year: "2010",
    tag: "classic"
  },
  {
    id: "f_3014",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149470/scoopcast_frames/Chess_of_the_Wind_1976.jpg",
    answer: "CHESS OF THE WIND",
    year: "1976",
    tag: "classic"
  },
  {
    id: "f_3015",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149471/scoopcast_frames/The_Promised_Land_2023.jpg",
    answer: "THE PROMISED LAND",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_3016",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149473/scoopcast_frames/Renfield_2023.jpg",
    answer: "RENFIELD",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_3017",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598417/scoopcast_frames/What_Have_They_Done_To_Your_Daughters_1974.jpg",
    answer: "WHAT HAVE THEY DONE TO YOUR DAUGHTERS?",
    year: "1974",
    tag: "classic"
  },
  {
    id: "f_3018",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597709/scoopcast_frames/Armageddon_1998.jpg",
    answer: "ARMAGEDDON",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_3019",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149476/scoopcast_frames/Perpetrator_2023.jpg",
    answer: "PERPETRATOR",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_3020",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597866/scoopcast_frames/Poison_2023_2023.jpg",
    answer: "POISON (2023)",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_3021",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149478/scoopcast_frames/Tommy_1975.jpg",
    answer: "TOMMY",
    year: "1975",
    tag: "classic"
  },
  {
    id: "f_3022",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149480/scoopcast_frames/Spencer_2021.jpg",
    answer: "SPENCER",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_3023",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149481/scoopcast_frames/Hagazussa_2017.jpg",
    answer: "HAGAZUSSA",
    year: "2017",
    tag: "classic"
  },
  {
    id: "f_3024",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597399/scoopcast_frames/The_Game_1997.jpg",
    answer: "THE GAME",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_3025",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588834/scoopcast_frames/Spectre_2015.jpg",
    answer: "SPECTRE",
    year: "2015",
    tag: "classic"
  },
  {
    id: "f_3026",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597853/scoopcast_frames/Fear_X_2003.jpg",
    answer: "FEAR X",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_3027",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589006/scoopcast_frames/Curse_of_the_Crimson_Altar_1968.jpg",
    answer: "CURSE OF THE CRIMSON ALTAR",
    year: "1968",
    tag: "classic"
  },
  {
    id: "f_3028",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149486/scoopcast_frames/Phase_IV_1974.jpg",
    answer: "PHASE IV",
    year: "1974",
    tag: "classic"
  },
  {
    id: "f_3029",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149489/scoopcast_frames/Beetlejuice_Beetlejuice_2024.jpg",
    answer: "BEETLEJUICE BEETLEJUICE",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_3030",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149492/scoopcast_frames/Singapore_Sling_1990.jpg",
    answer: "SINGAPORE SLING",
    year: "1990",
    tag: "classic"
  },
  {
    id: "f_3031",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149493/scoopcast_frames/Insidious_The_Last_Key_2018.jpg",
    answer: "INSIDIOUS: THE LAST KEY",
    year: "2018",
    tag: "classic"
  },
  {
    id: "f_3032",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149494/scoopcast_frames/Insidious_Chapter_2_2013.jpg",
    answer: "INSIDIOUS: CHAPTER 2",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_3033",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589324/scoopcast_frames/Gaslight_1944.jpg",
    answer: "GASLIGHT",
    year: "1944",
    tag: "classic"
  },
  {
    id: "f_3034",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149498/scoopcast_frames/The_Goldfinch_2019.jpg",
    answer: "THE GOLDFINCH",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_3035",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598275/scoopcast_frames/Witness_In_The_City_1959.jpg",
    answer: "WITNESS IN THE CITY",
    year: "1959",
    tag: "classic"
  },
  {
    id: "f_3036",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149504/scoopcast_frames/The_Loved_Ones_2009.jpg",
    answer: "THE LOVED ONES",
    year: "2009",
    tag: "classic"
  },
  {
    id: "f_3037",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149503/scoopcast_frames/Janet_Planet_2023.jpg",
    answer: "JANET PLANET",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_3038",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149505/scoopcast_frames/The_Gospel_According_To_St_Matthew_1964.jpg",
    answer: "THE GOSPEL ACCORDING TO ST. MATTHEW",
    year: "1964",
    tag: "classic"
  },
  {
    id: "f_3039",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149506/scoopcast_frames/The_Book_of_Clarence_2023.jpg",
    answer: "THE BOOK OF CLARENCE",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_3040",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598412/scoopcast_frames/Hard_Boiled_1992.jpg",
    answer: "HARD BOILED",
    year: "1992",
    tag: "classic"
  },
  {
    id: "f_3041",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598665/scoopcast_frames/Dobermann_1997.jpg",
    answer: "DOBERMANN",
    year: "1997",
    tag: "classic"
  },
  {
    id: "f_3042",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598750/scoopcast_frames/The_Vertical_Ray_of_the_Sun_2000.jpg",
    answer: "THE VERTICAL RAY OF THE SUN",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_3043",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598577/scoopcast_frames/What_A_Way_To_Go_1964.jpg",
    answer: "WHAT A WAY TO GO!",
    year: "1964",
    tag: "classic"
  },
  {
    id: "f_3044",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149514/scoopcast_frames/Little_Shop_of_Horrors_1986.jpg",
    answer: "LITTLE SHOP OF HORRORS",
    year: "1986",
    tag: "classic"
  },
  {
    id: "f_3045",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149516/scoopcast_frames/Desert_Fury_1947.jpg",
    answer: "DESERT FURY",
    year: "1947",
    tag: "classic"
  },
  {
    id: "f_3046",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598587/scoopcast_frames/Nightsiren_2022.jpg",
    answer: "NIGHTSIREN",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_3047",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149517/scoopcast_frames/The_Big_Heat_1953.jpg",
    answer: "THE BIG HEAT",
    year: "1953",
    tag: "classic"
  },
  {
    id: "f_3048",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598087/scoopcast_frames/Frankenstein_2025_2025.jpg",
    answer: "FRANKENSTEIN (2025)",
    year: "2025",
    tag: "new"
  },
  {
    id: "f_3049",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149519/scoopcast_frames/Vivarium_2019.jpg",
    answer: "VIVARIUM",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_3050",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149521/scoopcast_frames/White_River_2023.jpg",
    answer: "WHITE RIVER",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_3051",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598817/scoopcast_frames/Utama_2022.jpg",
    answer: "UTAMA",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_3052",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597396/scoopcast_frames/Black_Sea_2014.jpg",
    answer: "BLACK SEA",
    year: "2014",
    tag: "classic"
  },
  {
    id: "f_3053",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149524/scoopcast_frames/Fuzzy_Head_2023.jpg",
    answer: "FUZZY HEAD",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_3054",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149524/scoopcast_frames/How_To_Blow_Up_A_Pipeline_2022.jpg",
    answer: "HOW TO BLOW UP A PIPELINE",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_3055",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599070/scoopcast_frames/Apur_Sansar_1959.jpg",
    answer: "APUR SANSAR",
    year: "1959",
    tag: "classic"
  },
  {
    id: "f_3056",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589376/scoopcast_frames/The_Karate_Kid_1984.jpg",
    answer: "THE KARATE KID",
    year: "1984",
    tag: "classic"
  },
  {
    id: "f_3057",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149530/scoopcast_frames/Cobweb_%EA%B1%B0%EB%AF%B8%EC%A7%91_2023.jpg",
    answer: "COBWEB (거미집)",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_3058",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588069/scoopcast_frames/I_Came_By_2022.jpg",
    answer: "I CAME BY",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_3059",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149531/scoopcast_frames/The_Mummy_1932_1932.jpg",
    answer: "THE MUMMY (1932)",
    year: "1932",
    tag: "classic"
  },
  {
    id: "f_3060",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149532/scoopcast_frames/Trim_Season_2023.jpg",
    answer: "TRIM SEASON",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_3061",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149531/scoopcast_frames/Beyond_The_Valley_Of_The_Dolls_1970.jpg",
    answer: "BEYOND THE VALLEY OF THE DOLLS",
    year: "1970",
    tag: "classic"
  },
  {
    id: "f_3062",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149532/scoopcast_frames/Anselm_2023.jpg",
    answer: "ANSELM",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_3063",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149534/scoopcast_frames/Halloween_Kills_2021.jpg",
    answer: "HALLOWEEN KILLS",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_3064",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149535/scoopcast_frames/Swing_Kids_2018.jpg",
    answer: "SWING KIDS",
    year: "2018",
    tag: "classic"
  },
  {
    id: "f_3065",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790589367/scoopcast_frames/Bullet_Train_2022.jpg",
    answer: "BULLET TRAIN",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_3066",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598821/scoopcast_frames/Watcher_2022.jpg",
    answer: "WATCHER",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_3067",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149538/scoopcast_frames/Demonlover_2002.jpg",
    answer: "DEMONLOVER",
    year: "2002",
    tag: "classic"
  },
  {
    id: "f_3068",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598823/scoopcast_frames/Death_Game_1977.jpg",
    answer: "DEATH GAME",
    year: "1977",
    tag: "classic"
  },
  {
    id: "f_3069",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598164/scoopcast_frames/Heroic_Trio_2_Executioners_1993.jpg",
    answer: "HEROIC TRIO 2: EXECUTIONERS",
    year: "1993",
    tag: "classic"
  },
  {
    id: "f_3070",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598664/scoopcast_frames/The_Church_1989.jpg",
    answer: "THE CHURCH",
    year: "1989",
    tag: "classic"
  },
  {
    id: "f_3071",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149542/scoopcast_frames/The_Hunt_2020.jpg",
    answer: "THE HUNT",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_3072",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149542/scoopcast_frames/Night_of_the_Creeps_1986.jpg",
    answer: "NIGHT OF THE CREEPS",
    year: "1986",
    tag: "classic"
  },
  {
    id: "f_3073",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598586/scoopcast_frames/All_I_Desire_1953.jpg",
    answer: "ALL I DESIRE",
    year: "1953",
    tag: "classic"
  },
  {
    id: "f_3074",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149544/scoopcast_frames/Please_Baby_Please_2022.jpg",
    answer: "PLEASE BABY PLEASE",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_3075",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588822/scoopcast_frames/Fortress_1992.jpg",
    answer: "FORTRESS",
    year: "1992",
    tag: "classic"
  },
  {
    id: "f_3076",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149545/scoopcast_frames/All_The_Presidents_Men_1976.jpg",
    answer: "ALL THE PRESIDENT'S MEN",
    year: "1976",
    tag: "classic"
  },
  {
    id: "f_3077",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598891/scoopcast_frames/Ghostbusters_Afterlife_2021.jpg",
    answer: "GHOSTBUSTERS: AFTERLIFE",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_3078",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149547/scoopcast_frames/Ambulance_2022.jpg",
    answer: "AMBULANCE",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_3079",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598413/scoopcast_frames/Cmon_Cmon_2021.jpg",
    answer: "C'MON C'MON",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_3080",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598238/scoopcast_frames/The_Fearmakers_1958.jpg",
    answer: "THE FEARMAKERS",
    year: "1958",
    tag: "classic"
  },
  {
    id: "f_3081",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790597355/scoopcast_frames/Hellraiser_2022_2022.jpg",
    answer: "HELLRAISER (2022)",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_3082",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149552/scoopcast_frames/The_Peasants_2023.jpg",
    answer: "THE PEASANTS",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_3083",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598742/scoopcast_frames/Creed_II_2018.jpg",
    answer: "CREED II",
    year: "2018",
    tag: "classic"
  },
  {
    id: "f_3084",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149555/scoopcast_frames/Sasquatch_Sunset_2024.jpg",
    answer: "SASQUATCH SUNSET",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_3085",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149563/scoopcast_frames/The_Sentinel_1977.jpg",
    answer: "THE SENTINEL",
    year: "1977",
    tag: "classic"
  },
  {
    id: "f_3086",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599483/scoopcast_frames/The_Big_Trail_1930.jpg",
    answer: "THE BIG TRAIL",
    year: "1930",
    tag: "classic"
  },
  {
    id: "f_3087",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599800/scoopcast_frames/Silent_Running_1972.jpg",
    answer: "SILENT RUNNING",
    year: "1972",
    tag: "classic"
  },
  {
    id: "f_3088",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599468/scoopcast_frames/The_Empire_Strikes_Back_1980.jpg",
    answer: "THE EMPIRE STRIKES BACK",
    year: "1980",
    tag: "classic"
  },
  {
    id: "f_3089",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599373/scoopcast_frames/White_Of_The_Eye_1987.jpg",
    answer: "WHITE OF THE EYE",
    year: "1987",
    tag: "classic"
  },
  {
    id: "f_3090",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149602/scoopcast_frames/Everyday_2012.jpg",
    answer: "EVERYDAY",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_3091",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790600111/scoopcast_frames/To_Die_For_1995.jpg",
    answer: "TO DIE FOR",
    year: "1995",
    tag: "classic"
  },
  {
    id: "f_3092",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149643/scoopcast_frames/The_Immigrant_2013.jpg",
    answer: "THE IMMIGRANT",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_3093",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149644/scoopcast_frames/Open_Range_2003.jpg",
    answer: "OPEN RANGE",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_3094",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149648/scoopcast_frames/Seabiscuit_2003.jpg",
    answer: "SEABISCUIT",
    year: "2003",
    tag: "classic"
  },
  {
    id: "f_3095",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149724/scoopcast_frames/The_Great_Dictator_1940.jpg",
    answer: "THE GREAT DICTATOR",
    year: "1940",
    tag: "classic"
  },
  {
    id: "f_3096",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790600235/scoopcast_frames/La_Belle_et_la_B%C3%AAte_1946.jpg",
    answer: "LA BELLE ET LA BÊTE",
    year: "1946",
    tag: "classic"
  },
  {
    id: "f_3097",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599957/scoopcast_frames/Ghostbusters_2_1989.jpg",
    answer: "GHOSTBUSTERS 2",
    year: "1989",
    tag: "classic"
  },
  {
    id: "f_3098",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149836/scoopcast_frames/Zero_Dark_Thirty_2012.jpg",
    answer: "ZERO DARK THIRTY",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_3099",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149841/scoopcast_frames/Man_Of_Steel_2013.jpg",
    answer: "MAN OF STEEL",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_3100",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149877/scoopcast_frames/Paris_Texas_1984.jpg",
    answer: "PARIS, TEXAS",
    year: "1984",
    tag: "classic"
  },
  {
    id: "f_3101",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149885/scoopcast_frames/Layer_Cake_2004.jpg",
    answer: "LAYER CAKE",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_3102",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599565/scoopcast_frames/The_Bird_With_The_Crystal_Plumage_1970.jpg",
    answer: "THE BIRD WITH THE CRYSTAL PLUMAGE",
    year: "1970",
    tag: "classic"
  },
  {
    id: "f_3103",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599568/scoopcast_frames/A_History_of_Violence_2005.jpg",
    answer: "A HISTORY OF VIOLENCE",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_3104",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599669/scoopcast_frames/Walk_The_Line_2005.jpg",
    answer: "WALK THE LINE",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_3105",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794149929/scoopcast_frames/Django_Unchained_2012.jpg",
    answer: "DJANGO UNCHAINED",
    year: "2012",
    tag: "classic"
  },
  {
    id: "f_3106",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599904/scoopcast_frames/Youre_Next_2013.jpg",
    answer: "YOU'RE NEXT",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_3107",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790600296/scoopcast_frames/Streetwise_1984.jpg",
    answer: "STREETWISE",
    year: "1984",
    tag: "classic"
  },
  {
    id: "f_3108",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794150030/scoopcast_frames/Creepshow_1982.jpg",
    answer: "CREEPSHOW",
    year: "1982",
    tag: "classic"
  },
  {
    id: "f_3109",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790600393/scoopcast_frames/Back_to_the_Future_II_1989.jpg",
    answer: "BACK TO THE FUTURE II",
    year: "1989",
    tag: "classic"
  },
  {
    id: "f_3110",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794150087/scoopcast_frames/Three_Colours_Blue_1993.jpg",
    answer: "THREE COLOURS: BLUE",
    year: "1993",
    tag: "classic"
  },
  {
    id: "f_3111",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599502/scoopcast_frames/Dancer_In_The_Dark_2000.jpg",
    answer: "DANCER IN THE DARK",
    year: "2000",
    tag: "classic"
  },
  {
    id: "f_3112",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599225/scoopcast_frames/Winter_Light_1963.jpg",
    answer: "WINTER LIGHT",
    year: "1963",
    tag: "classic"
  },
  {
    id: "f_3113",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599999/scoopcast_frames/First_Cow_2019.jpg",
    answer: "FIRST COW",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_3114",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794150114/scoopcast_frames/The_Last_Days_On_Mars_2013.jpg",
    answer: "THE LAST DAYS ON MARS",
    year: "2013",
    tag: "classic"
  },
  {
    id: "f_3115",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794150120/scoopcast_frames/Star_Wars_1977.jpg",
    answer: "STAR WARS",
    year: "1977",
    tag: "classic"
  },
  {
    id: "f_3116",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599881/scoopcast_frames/Selah_and_the_Spades_2019.png",
    answer: "SELAH AND THE SPADES",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_3117",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790599984/scoopcast_frames/The_Conformist_1970.jpg",
    answer: "THE CONFORMIST",
    year: "1970",
    tag: "classic"
  },
  {
    id: "f_3118",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794150183/scoopcast_frames/Mala_Noche_1986.jpg",
    answer: "MALA NOCHE",
    year: "1986",
    tag: "classic"
  },
  {
    id: "f_3119",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794150185/scoopcast_frames/Fear_and_Loathing_In_Las_Vegas_1998.jpg",
    answer: "FEAR AND LOATHING IN LAS VEGAS",
    year: "1998",
    tag: "classic"
  },
  {
    id: "f_3120",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794168361/scoopcast_frames/In_Water_2023.jpg",
    answer: "IN WATER",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_3121",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598528/scoopcast_frames/Tchaikovskys_Wife_2022.jpg",
    answer: "TCHAIKOVSKY'S WIFE",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_3122",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794168421/scoopcast_frames/Dark_Harvest_2023.jpg",
    answer: "DARK HARVEST",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_3123",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598052/scoopcast_frames/The_Peoples_Joker_2022.jpg",
    answer: "THE PEOPLE'S JOKER",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_3124",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794168434/scoopcast_frames/Master_Gardener_2022.jpg",
    answer: "MASTER GARDENER",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_3125",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790598655/scoopcast_frames/The_Last_Year_of_Darkness_2023.jpg",
    answer: "THE LAST YEAR OF DARKNESS",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_3126",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588868/scoopcast_frames/Safety_Last_1923.jpg",
    answer: "SAFETY LAST!",
    year: "1923",
    tag: "classic"
  },
  {
    id: "f_3127",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794168464/scoopcast_frames/Teen_Spirit_2023.jpg",
    answer: "TEEN SPIRIT",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_3128",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1790588929/scoopcast_frames/The_Baby_Carriage_1963.jpg",
    answer: "THE BABY CARRIAGE",
    year: "1963",
    tag: "classic"
  },
  {
    id: "f_3129",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794326438/scoopcast_frames/Summer_of_85_2020.jpg",
    answer: "SUMMER OF 85",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_3130",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794347112/scoopcast_frames/In_The_Realm_of_the_Senses_1976.jpg",
    answer: "IN THE REALM OF THE SENSES",
    year: "1976",
    tag: "classic"
  },
  {
    id: "f_3131",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794370277/scoopcast_frames/Thriller_A_Cruel_Picture_1973.jpg",
    answer: "THRILLER: A CRUEL PICTURE",
    year: "1973",
    tag: "classic"
  },
  {
    id: "f_3132",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794544622/scoopcast_frames/The_Discreet_Charm_of_the_Bourgeoisie_1972.jpg",
    answer: "THE DISCREET CHARM OF THE BOURGEOISIE",
    year: "1972",
    tag: "classic"
  },
  {
    id: "f_3133",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794716423/scoopcast_frames/Cats_Eye_1985.jpg",
    answer: "CAT'S EYE",
    year: "1985",
    tag: "classic"
  },
  {
    id: "f_3134",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1794895455/scoopcast_frames/Fantasia_1940.jpg",
    answer: "FANTASIA",
    year: "1940",
    tag: "classic"
  },
  {
    id: "f_3135",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1795066204/scoopcast_frames/The_French_Connection_II_1975.jpg",
    answer: "THE FRENCH CONNECTION II",
    year: "1975",
    tag: "classic"
  },
  {
    id: "f_3136",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1795151971/scoopcast_frames/Trafic_1971.jpg",
    answer: "TRAFIC",
    year: "1971",
    tag: "classic"
  },
  {
    id: "f_3137",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1795237859/scoopcast_frames/The_Trial_of_the_Chicago_7_2020.jpg",
    answer: "THE TRIAL OF THE CHICAGO 7",
    year: "2020",
    tag: "classic"
  },
  {
    id: "f_3138",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1795463093/scoopcast_frames/The_Empire_2024.jpg",
    answer: "THE EMPIRE",
    year: "2024",
    tag: "new"
  },
  {
    id: "f_3139",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1795463134/scoopcast_frames/The_Fabulous_Baron_Munchausen_1962.jpg",
    answer: "THE FABULOUS BARON MUNCHAUSEN",
    year: "1962",
    tag: "classic"
  },
  {
    id: "f_3140",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1795507014/scoopcast_frames/Cyrano_2021.jpg",
    answer: "CYRANO",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_3141",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1795588340/scoopcast_frames/The_Confession_1970.jpg",
    answer: "THE CONFESSION",
    year: "1970",
    tag: "classic"
  },
  {
    id: "f_3142",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1795674246/scoopcast_frames/Kanal_1957.jpg",
    answer: "KANAL",
    year: "1957",
    tag: "classic"
  },
  {
    id: "f_3143",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1795760013/scoopcast_frames/One_Eyed_Jacks_1961.jpg",
    answer: "ONE-EYED JACKS",
    year: "1961",
    tag: "classic"
  },
  {
    id: "f_3144",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1795845206/scoopcast_frames/Catherine_Called_Birdy_2022.jpg",
    answer: "CATHERINE CALLED BIRDY",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_3145",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1795970428/scoopcast_frames/Force_of_Evil_1948.jpg",
    answer: "FORCE OF EVIL",
    year: "1948",
    tag: "classic"
  },
  {
    id: "f_3146",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1796017333/scoopcast_frames/The_Tall_T_1957.jpg",
    answer: "THE TALL T",
    year: "1957",
    tag: "classic"
  },
  {
    id: "f_3147",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1796218090/scoopcast_frames/Snow_White_and_the_Seven_Dwarfs_1937.jpg",
    answer: "SNOW WHITE AND THE SEVEN DWARFS",
    year: "1937",
    tag: "classic"
  },
  {
    id: "f_3148",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1796387417/scoopcast_frames/Hotel_2004.jpg",
    answer: "HOTEL",
    year: "2004",
    tag: "classic"
  },
  {
    id: "f_3149",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1796534434/scoopcast_frames/Secret_Beyond_The_Door_1947.jpg",
    answer: "SECRET BEYOND THE DOOR",
    year: "1947",
    tag: "classic"
  },
  {
    id: "f_3150",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1796780189/scoopcast_frames/The_Interpreter_2005.jpg",
    answer: "THE INTERPRETER",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_3151",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1797037401/scoopcast_frames/Leatherface_2017.jpg",
    answer: "LEATHERFACE",
    year: "2017",
    tag: "classic"
  },
  {
    id: "f_3152",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1797118623/scoopcast_frames/Design_For_Living_1933.jpg",
    answer: "DESIGN FOR LIVING",
    year: "1933",
    tag: "classic"
  },
  {
    id: "f_3153",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1797228079/scoopcast_frames/Border_Incident_1949.jpg",
    answer: "BORDER INCIDENT",
    year: "1949",
    tag: "classic"
  },
  {
    id: "f_3154",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1797391416/scoopcast_frames/King_Richard_2021.jpg",
    answer: "KING RICHARD",
    year: "2021",
    tag: "classic"
  },
  {
    id: "f_3155",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1797446145/scoopcast_frames/Lupin_III_The_Castle_of_Cagliostro_1979.jpg",
    answer: "LUPIN III: THE CASTLE OF CAGLIOSTRO",
    year: "1979",
    tag: "classic"
  },
  {
    id: "f_3156",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1797480974/scoopcast_frames/A_Bittersweet_Life_2005.jpg",
    answer: "A BITTERSWEET LIFE",
    year: "2005",
    tag: "classic"
  },
  {
    id: "f_3157",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1797538477/scoopcast_frames/The_Man_From_Laramie_1955.jpg",
    answer: "THE MAN FROM LARAMIE",
    year: "1955",
    tag: "classic"
  },
  {
    id: "f_3158",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1797651062/scoopcast_frames/Scream_VI_2023.jpg",
    answer: "SCREAM VI",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_3159",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1797736458/scoopcast_frames/The_Big_City_1963.jpg",
    answer: "THE BIG CITY",
    year: "1963",
    tag: "classic"
  },
  {
    id: "f_3160",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1797795859/scoopcast_frames/28_Years_Later_2025.jpg",
    answer: "28 YEARS LATER",
    year: "2025",
    tag: "new"
  },
  {
    id: "f_3161",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1797795874/scoopcast_frames/The_Animal_Kingdom_2023.jpg",
    answer: "THE ANIMAL KINGDOM",
    year: "2023",
    tag: "classic"
  },
  {
    id: "f_3162",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1797916179/scoopcast_frames/Brother_2022.jpg",
    answer: "BROTHER",
    year: "2022",
    tag: "classic"
  },
  {
    id: "f_3163",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1797973976/scoopcast_frames/Tokyo_Story_1953.jpg",
    answer: "TOKYO STORY",
    year: "1953",
    tag: "classic"
  },
  {
    id: "f_3164",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1798086799/scoopcast_frames/Brotherhood_of_the_Wolf_2001.jpg",
    answer: "BROTHERHOOD OF THE WOLF",
    year: "2001",
    tag: "classic"
  },
  {
    id: "f_3165",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1798172001/scoopcast_frames/The_Shop_Around_The_Corner_1940.jpg",
    answer: "THE SHOP AROUND THE CORNER",
    year: "1940",
    tag: "classic"
  },
  {
    id: "f_3166",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1798431461/scoopcast_frames/Closely_Watched_Trains_1966.jpg",
    answer: "CLOSELY WATCHED TRAINS",
    year: "1966",
    tag: "classic"
  },
  {
    id: "f_3167",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1798522527/scoopcast_frames/From_Up_On_Poppy_Hill_2011.jpg",
    answer: "FROM UP ON POPPY HILL",
    year: "2011",
    tag: "classic"
  },
  {
    id: "f_3168",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1798605359/scoopcast_frames/The_Painted_Bird_2019.jpg",
    answer: "THE PAINTED BIRD",
    year: "2019",
    tag: "classic"
  },
  {
    id: "f_3169",
    category: "frames",
    type: "image",
    content: "https://res.cloudinary.com/nvwgbyr3/image/upload/v1798667195/scoopcast_frames/Last_Embrace_1979.jpg",
    answer: "LAST EMBRACE",
    year: "1979",
    tag: "classic"
  },

  // ── Guess The Dialogue (400 Curated Dialogues: 200 Bollywood + 200 Hollywood) ──
  ...DIALOGUE_CATALOG,

];
