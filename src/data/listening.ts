// Curated public links verified on 20 December 2026. Do not import private recordings or distribution drafts.
export type Platform = 'Suno' | 'SoundCloud' | 'Audiomack' | 'Audius';
export const artistProfiles: Record<Platform,string> = {
  "Suno": "https://suno.com/@meridiancourt",
  "SoundCloud": "https://soundcloud.com/meridiancourt",
  "Audiomack": "https://audiomack.com/meridiancourt",
  "Audius": "https://audius.co/meridiancourt"
};
export interface Recording { position:number; label:string; title:string; url:string; archiveSlug?:string }
export interface AlbumListening { platforms:Partial<Record<Platform,string>>; recordings:Recording[] }
export const listening: Record<string,AlbumListening> = {
  "the-lives-between": {
    "platforms": {
      "Suno": "https://suno.com/album/e365e82b-7b72-4362-bc0d-403511337be6"
    },
    "recordings": [
      {
        "position": 1,
        "label": "ARCHIVE I",
        "title": "AFTER THE DAWN",
        "url": "https://suno.com/song/a1ad72bf-fd0a-48b5-b262-159173acb8ff",
        "archiveSlug": "the-lives-between-archive-01"
      },
      {
        "position": 2,
        "label": "TRACK 1",
        "title": "WHO TOLD YOU HER NAME?",
        "url": "https://suno.com/song/26a0cf73-8c47-4eae-b491-37a6f49a4501"
      },
      {
        "position": 3,
        "label": "TRACK 2",
        "title": "IT ANSWERS BACK",
        "url": "https://suno.com/song/0720db1e-6f5a-47e6-8db3-b4bfd599df5d"
      },
      {
        "position": 4,
        "label": "TRACK 3",
        "title": "NOT ON THE MAP",
        "url": "https://suno.com/song/e258495b-16dd-4093-a898-1901c1649688"
      },
      {
        "position": 5,
        "label": "ARCHIVE II",
        "title": "RESIDUAL THEORY",
        "url": "https://suno.com/song/9bad3e70-d31e-423f-b283-aa8191b019ea",
        "archiveSlug": "the-lives-between-archive-02"
      },
      {
        "position": 6,
        "label": "TRACK 4",
        "title": "WRONG SIDE OF THE GLASS",
        "url": "https://suno.com/song/953bd69d-1535-4128-8f94-c7a2736ba59b"
      },
      {
        "position": 7,
        "label": "TRACK 5",
        "title": "DON'T CALL IT A GHOST",
        "url": "https://suno.com/song/7b4247e3-eae5-437e-963c-8f14b484c810"
      },
      {
        "position": 8,
        "label": "TRACK 6",
        "title": "FEWER TOMORROWS",
        "url": "https://suno.com/song/d3de9ff5-e788-43b1-bccd-e80b3bfac4cb"
      },
      {
        "position": 9,
        "label": "ARCHIVE III",
        "title": "THE PATTERN CHANGES",
        "url": "https://suno.com/song/9737d7d3-9d66-475b-8486-01d6afe79710",
        "archiveSlug": "the-lives-between-archive-03"
      },
      {
        "position": 10,
        "label": "TRACK 7",
        "title": "THE ROOM WAS HERE",
        "url": "https://suno.com/song/486d6623-18e0-461c-93e5-0c6ace19925b"
      },
      {
        "position": 11,
        "label": "TRACK 8",
        "title": "STAY ON YOUR SIDE",
        "url": "https://suno.com/song/4fe91d5f-436b-4ea6-af16-262dc630df8d"
      },
      {
        "position": 12,
        "label": "TRACK 9",
        "title": "I KNOW",
        "url": "https://suno.com/song/fa9501f5-eac3-4b7b-b830-d70eb9b7782a"
      },
      {
        "position": 13,
        "label": "ARCHIVE IV",
        "title": "A SECOND SIGNATURE",
        "url": "https://suno.com/song/8fa54d90-9652-4a97-ac57-7b99105e9080",
        "archiveSlug": "the-lives-between-archive-04"
      },
      {
        "position": 14,
        "label": "TRACK 10",
        "title": "THE SAME SEAL",
        "url": "https://suno.com/song/908ef210-0580-4a89-91f0-2ac5a20cbb43"
      },
      {
        "position": 15,
        "label": "TRACK 11",
        "title": "WE DID",
        "url": "https://suno.com/song/351d49aa-9b29-452a-a6b7-acce8800ad2e"
      }
    ]
  },
  "all-that-might-have-been": {
    "platforms": {
      "Suno": "https://suno.com/album/cbcb9873-90b5-48a0-9b2b-c27ea08c1350"
    },
    "recordings": [
      {
        "position": 1,
        "label": "TRACK 1",
        "title": "WHERE THE ANSWERS END",
        "url": "https://suno.com/song/55593fac-a182-4087-92f7-529f59b6afa5"
      },
      {
        "position": 2,
        "label": "TRACK 2",
        "title": "THE PATTERN REMAINS",
        "url": "https://suno.com/song/b97d157e-20e7-402a-8b54-8fa9aa4213bb"
      },
      {
        "position": 3,
        "label": "ARCHIVE I",
        "title": "THE RESIDUAL",
        "url": "https://suno.com/song/6ebb41c2-a6f4-49b6-8204-d2af766f2011",
        "archiveSlug": "all-that-might-have-been-archive-01"
      },
      {
        "position": 4,
        "label": "TRACK 3",
        "title": "THE CALCULATION",
        "url": "https://suno.com/song/f0ac0d69-ab9f-446b-95bb-0a4c47bc52af"
      },
      {
        "position": 5,
        "label": "ARCHIVE II",
        "title": "THE ANCHOR",
        "url": "https://suno.com/song/94ce64af-9c55-4b39-abc9-7c95fe5b065f",
        "archiveSlug": "all-that-might-have-been-archive-02"
      },
      {
        "position": 6,
        "label": "TRACK 4",
        "title": "UNDER A BURNING SKY",
        "url": "https://suno.com/song/5835b380-7d2e-4295-bc84-79584cdba984"
      },
      {
        "position": 7,
        "label": "TRACK 5",
        "title": "FIND ME THE FAULT",
        "url": "https://suno.com/song/eb609fe5-0369-4382-be76-8ac3cf8e3eab"
      },
      {
        "position": 8,
        "label": "TRACK 6",
        "title": "NO ONE TO BLAME",
        "url": "https://suno.com/song/ad774d1f-de00-4c5c-91c3-6c002a40ed5e"
      },
      {
        "position": 9,
        "label": "ARCHIVE III",
        "title": "THE CLOSED PATH",
        "url": "https://suno.com/song/01951a86-a173-450c-8e49-bad3e8cea1f4",
        "archiveSlug": "all-that-might-have-been-archive-03"
      },
      {
        "position": 10,
        "label": "TRACK 7",
        "title": "THE PATH THAT REMAINED",
        "url": "https://suno.com/song/22fee880-d78f-4cbe-91de-a974fa264605"
      },
      {
        "position": 11,
        "label": "TRACK 8",
        "title": "THE CROSSING",
        "url": "https://suno.com/song/2b4c072a-9bb9-4345-a26c-74003941171e"
      },
      {
        "position": 12,
        "label": "TRACK 9",
        "title": "ALL THAT MIGHT HAVE BEEN",
        "url": "https://suno.com/song/a99cbd61-c643-4550-a839-266d83b0be58"
      },
      {
        "position": 13,
        "label": "TRACK 10",
        "title": "NOT MINE TO TAKE",
        "url": "https://suno.com/song/ecf8f9ec-7acf-4501-a9db-59104a308389"
      },
      {
        "position": 14,
        "label": "TRACK 11",
        "title": "WHAT WE LEAVE OPEN",
        "url": "https://suno.com/song/a698b1f5-9558-4ad4-b763-d253819e3d3a"
      },
      {
        "position": 15,
        "label": "ARCHIVE IV",
        "title": "CROSSING VERIFIED",
        "url": "https://suno.com/song/6280998c-cc5b-475e-81e7-36fe06d9726f",
        "archiveSlug": "all-that-might-have-been-archive-04"
      },
      {
        "position": 16,
        "label": "TRACK 12",
        "title": "YOU WERE ALLOWED TO KNOW",
        "url": "https://suno.com/song/fe26f635-1cb5-4efd-8edb-2cd403d55fbe"
      },
      {
        "position": 17,
        "label": "TRACK 13",
        "title": "THE LIFE ALREADY LIVED",
        "url": "https://suno.com/song/97942a6b-9f5c-4da6-afc7-1a43bcfa3965"
      },
      {
        "position": 18,
        "label": "ARCHIVE V",
        "title": "THE OPEN WOUND",
        "url": "https://suno.com/song/d7b96110-7ade-4a12-a0a1-e70ca6c31ba0",
        "archiveSlug": "all-that-might-have-been-archive-05"
      },
      {
        "position": 19,
        "label": "TRACK 14",
        "title": "ALL THE ANSWERS",
        "url": "https://suno.com/song/1da87f19-3d20-4c7d-8e3c-40b02b65b5e2"
      }
    ]
  },
  "beyond-the-veil": {
    "platforms": {
      "Suno": "https://suno.com/album/5580c7de-b7f8-4971-a6f3-ac3ab9da4132"
    },
    "recordings": [
      {
        "position": 1,
        "label": "ARCHIVE I",
        "title": "BEYOND THE VEIL",
        "url": "https://suno.com/song/556f2deb-75cb-4e7c-a967-a9f2a1e05d70",
        "archiveSlug": "beyond-the-veil-archive-01"
      },
      {
        "position": 2,
        "label": "TRACK 1",
        "title": "THE LIGHT BEYOND",
        "url": "https://suno.com/song/353ed935-d3b9-48f2-8669-72fef3dfdcae"
      },
      {
        "position": 3,
        "label": "TRACK 2",
        "title": "THE WEIGHT OF ETERNITY",
        "url": "https://suno.com/song/7eb0020f-3e82-4713-9bc7-36cdb98380c0"
      },
      {
        "position": 4,
        "label": "ARCHIVE II",
        "title": "THE HALL OF ARCHITECTS",
        "url": "https://suno.com/song/9010992a-bf0a-477d-8b24-2e37ca511c98",
        "archiveSlug": "beyond-the-veil-archive-02"
      },
      {
        "position": 5,
        "label": "TRACK 3",
        "title": "THE LIVING STONE",
        "url": "https://suno.com/song/1405090f-71cc-4a3a-a8ef-4c07ecf91722"
      },
      {
        "position": 6,
        "label": "ARCHIVE III",
        "title": "THE UNWRITTEN NAME",
        "url": "https://suno.com/song/82b3a807-59d4-4c47-bd97-5144c384b696",
        "archiveSlug": "beyond-the-veil-archive-03"
      },
      {
        "position": 7,
        "label": "TRACK 4",
        "title": "THE ENGINE TURNS",
        "url": "https://suno.com/song/46756227-e2a4-49e4-9708-d4c59335fedc"
      },
      {
        "position": 8,
        "label": "TRACK 5",
        "title": "THE WEIGHT OF CHOICE",
        "url": "https://suno.com/song/2dd87d4d-e292-4f01-ba18-c158e3240af8"
      },
      {
        "position": 9,
        "label": "ARCHIVE IV",
        "title": "THE FIRST ANOMALY",
        "url": "https://suno.com/song/7e7d727a-17fe-4a58-af5c-8e1b7f8a8cf7",
        "archiveSlug": "beyond-the-veil-archive-04"
      },
      {
        "position": 10,
        "label": "TRACK 6",
        "title": "THE SILENT FRACTURE",
        "url": "https://suno.com/song/12344e78-d3db-4f4a-b267-34b19c734716"
      },
      {
        "position": 11,
        "label": "TRACK 7",
        "title": "THE KEEPERS OF THE DAWN",
        "url": "https://suno.com/song/7bf0391c-09c4-4ad7-917e-494c49c3195a"
      },
      {
        "position": 12,
        "label": "ARCHIVE V",
        "title": "THE LAST OBSERVATION",
        "url": "https://suno.com/song/4519b8b2-b353-41ef-be7c-5dd8e31527bf",
        "archiveSlug": "beyond-the-veil-archive-05"
      },
      {
        "position": 13,
        "label": "TRACK 8",
        "title": "BEYOND THE VEIL",
        "url": "https://suno.com/song/3e580e00-1139-4dde-a864-83bcda3236c4"
      },
      {
        "position": 14,
        "label": "TRACK 9",
        "title": "ASCENSION",
        "url": "https://suno.com/song/973ae947-f7de-48da-8e2b-30a5a1eb1b1b"
      },
      {
        "position": 15,
        "label": "ARCHIVE VI",
        "title": "THE QUIET BEFORE",
        "url": "https://suno.com/song/f5f4491a-3889-4b57-8f7a-423f1ae93a87",
        "archiveSlug": "beyond-the-veil-archive-06"
      },
      {
        "position": 16,
        "label": "TRACK 10",
        "title": "WHEN THE STARS GROW STILL",
        "url": "https://suno.com/song/f4ef25fa-9ad6-46db-ad88-249462b544d4"
      },
      {
        "position": 17,
        "label": "TRACK 11",
        "title": "TOMORROW STILL REMAINS",
        "url": "https://suno.com/song/c6c9968f-9555-4749-95a3-1b47c05ef942"
      }
    ]
  },
  "what-tomorrow-costs": {
    "platforms": {
      "Suno": "https://suno.com/album/90c5b97f-b6d0-4a58-a67b-f204e10a4b4e"
    },
    "recordings": [
      {
        "position": 1,
        "label": "ARCHIVE I",
        "title": "THE LAST DEPARTURES",
        "url": "https://suno.com/song/d9fc5e23-3f09-4473-bf0c-4ab706a31a00",
        "archiveSlug": "what-tomorrow-costs-archive-01"
      },
      {
        "position": 2,
        "label": "TRACK 1",
        "title": "I DON'T WANT TO LEAVE",
        "url": "https://suno.com/song/4c0f41a5-1a48-4e1c-bb9f-5a8c90767189"
      },
      {
        "position": 3,
        "label": "TRACK 2",
        "title": "WAIT UNTIL MORNING",
        "url": "https://suno.com/song/85ac3a75-9060-41d4-9e6a-3a6d02496837"
      },
      {
        "position": 4,
        "label": "TRACK 3",
        "title": "HOW LONG DO WE WAIT?",
        "url": "https://suno.com/song/b084e4a7-064d-44e4-a004-98e1c080df86"
      },
      {
        "position": 5,
        "label": "TRACK 4",
        "title": "LET IT BEGIN",
        "url": "https://suno.com/song/a663bbd9-c904-4efe-885a-cbbeba2e4b71"
      },
      {
        "position": 6,
        "label": "TRACK 5",
        "title": "TOMORROW IS OURS",
        "url": "https://suno.com/song/bfb6725e-cf07-44c3-9c55-260768989f0e"
      },
      {
        "position": 7,
        "label": "ARCHIVE II",
        "title": "THE SAME PATTERN",
        "url": "https://suno.com/song/42afc5cf-bacb-41d7-b392-7dffd56ebf28",
        "archiveSlug": "what-tomorrow-costs-archive-02"
      },
      {
        "position": 8,
        "label": "TRACK 6",
        "title": "YOU CHOSE FOR US",
        "url": "https://suno.com/song/cf280a8e-1667-44fe-a55f-f99e6c7696d6"
      },
      {
        "position": 9,
        "label": "TRACK 7",
        "title": "WHAT WE NEVER ASKED",
        "url": "https://suno.com/song/5e99816b-1788-48d3-8ba4-e877031bb0d7"
      },
      {
        "position": 10,
        "label": "TRACK 8",
        "title": "I WON'T ASK YOU",
        "url": "https://suno.com/song/fd85436a-5969-44cc-80c0-079d70b28567"
      },
      {
        "position": 11,
        "label": "ARCHIVE III",
        "title": "THE ANSWERS WE HAD",
        "url": "https://suno.com/song/f9d83fbf-8067-459c-830e-4fa86b3f4778",
        "archiveSlug": "what-tomorrow-costs-archive-03"
      },
      {
        "position": 12,
        "label": "TRACK 9",
        "title": "SOMEONE HAS TO ANSWER",
        "url": "https://suno.com/song/47e10164-91fb-40b1-8b89-28c01f420b56"
      },
      {
        "position": 13,
        "label": "TRACK 10",
        "title": "WE CAN'T KEEP EVERYTHING",
        "url": "https://suno.com/song/9b33eedb-150f-4094-8db8-d06d5a458305"
      },
      {
        "position": 14,
        "label": "TRACK 11",
        "title": "STILL HERE",
        "url": "https://suno.com/song/d8ad98f7-66bf-437a-85a1-33b2cc3c1e4e"
      },
      {
        "position": 15,
        "label": "TRACK 12",
        "title": "NOT IN MY HANDS",
        "url": "https://suno.com/song/e1ee0a03-f9e8-46d9-bfc1-aa9e2efb9615"
      },
      {
        "position": 16,
        "label": "TRACK 13",
        "title": "TELL ME I'M WRONG",
        "url": "https://suno.com/song/abfa4000-cb86-48f9-a551-b387fbdc611a"
      },
      {
        "position": 17,
        "label": "ARCHIVE IV",
        "title": "THE ROOM GREW",
        "url": "https://suno.com/song/e32125e6-1cdd-459f-8e7b-c8a280905ed5",
        "archiveSlug": "what-tomorrow-costs-archive-04"
      },
      {
        "position": 18,
        "label": "TRACK 14",
        "title": "NO HEAD OF THE TABLE",
        "url": "https://suno.com/song/ebe06d11-8d8e-445f-98e4-c61607d3dd80"
      },
      {
        "position": 19,
        "label": "TRACK 15",
        "title": "WHAT TOMORROW COSTS",
        "url": "https://suno.com/song/cad0188a-b220-4ade-9c6a-db80093bdce9"
      },
      {
        "position": 20,
        "label": "ARCHIVE V",
        "title": "THE FIRST CIRCLE",
        "url": "https://suno.com/song/66ae728e-6606-41de-91e2-66a6af37bebf",
        "archiveSlug": "what-tomorrow-costs-archive-05"
      }
    ]
  },
  "the-unwritten-dawn": {
    "platforms": {
      "Suno": "https://suno.com/album/b026df30-0221-42ec-8394-fc182d060999"
    },
    "recordings": [
      {
        "position": 1,
        "label": "ARCHIVE I",
        "title": "AFTERMATH",
        "url": "https://suno.com/song/df5b7095-1e7c-48e4-aa4c-52319ab62c2b",
        "archiveSlug": "the-unwritten-dawn-archive-01"
      },
      {
        "position": 2,
        "label": "TRACK 1",
        "title": "THE WORLD STILL WAKES",
        "url": "https://suno.com/song/5ce15dfe-5c3e-4f06-a25c-8d8e19237f69"
      },
      {
        "position": 3,
        "label": "TRACK 2",
        "title": "HER NAME WAS MARIA",
        "url": "https://suno.com/song/6d0aa792-6815-4937-86b5-dddf4489c280"
      },
      {
        "position": 4,
        "label": "TRACK 3",
        "title": "THE SHAPE OF AN ABSENCE",
        "url": "https://suno.com/song/5104d846-b8f8-4565-8896-ab794d2e5f6b"
      },
      {
        "position": 5,
        "label": "ARCHIVE II",
        "title": "THE OTHER HISTORIES",
        "url": "https://suno.com/song/4c984269-d2e4-4bbc-b549-dfab02d7a717",
        "archiveSlug": "the-unwritten-dawn-archive-02"
      },
      {
        "position": 6,
        "label": "TRACK 4",
        "title": "THE WAR THAT NEVER WAS",
        "url": "https://suno.com/song/67d4d749-a65a-4571-b1d7-d58b4604b3d9"
      },
      {
        "position": 7,
        "label": "TRACK 5",
        "title": "CORRECTION",
        "url": "https://suno.com/song/10402490-e699-484d-b7d2-da036881f8e2"
      },
      {
        "position": 8,
        "label": "TRACK 6",
        "title": "CARRY THE COST",
        "url": "https://suno.com/song/4573ed1a-cbdd-473d-9f31-95744b86e50c"
      },
      {
        "position": 9,
        "label": "ARCHIVE III",
        "title": "THE CITY",
        "url": "https://suno.com/song/731da579-d6cf-4409-a4e4-89c1aa4027b0",
        "archiveSlug": "the-unwritten-dawn-archive-03"
      },
      {
        "position": 10,
        "label": "TRACK 7",
        "title": "PEOPLE LIVE HERE NOW",
        "url": "https://suno.com/song/9cd0cde3-573b-44c8-b1b7-dfc685d8210a"
      },
      {
        "position": 11,
        "label": "TRACK 8",
        "title": "NO CLEAN ANSWER",
        "url": "https://suno.com/song/b6100b34-7d57-4c5b-8930-b9c12426befc"
      },
      {
        "position": 12,
        "label": "ARCHIVE IV",
        "title": "FROM THE FRACTURES",
        "url": "https://suno.com/song/cf9b5ca1-95b5-4e44-b48b-f7ee8bd0583c",
        "archiveSlug": "the-unwritten-dawn-archive-04"
      },
      {
        "position": 13,
        "label": "TRACK 9",
        "title": "NOT A WOUND",
        "url": "https://suno.com/song/9e422f6e-d234-486a-b0de-c9553ee181b4"
      },
      {
        "position": 14,
        "label": "TRACK 10",
        "title": "WHAT WE CARRY",
        "url": "https://suno.com/song/30721e1e-002e-41a7-8332-b6c3993296cb"
      },
      {
        "position": 15,
        "label": "ARCHIVE V",
        "title": "THE FIRST CONTINUANCE",
        "url": "https://suno.com/song/33ab57f9-0a76-4202-9fcd-4993b7d54db8",
        "archiveSlug": "the-unwritten-dawn-archive-05"
      },
      {
        "position": 16,
        "label": "TRACK 11",
        "title": "CONTINUANCE",
        "url": "https://suno.com/song/d98b143b-2ea0-4768-9f2c-ee24cbeb1c29"
      }
    ]
  },
  "the-shattered-horizon": {
    "platforms": {
      "Suno": "https://suno.com/album/ce8b8bf8-31c2-435b-9867-8dbfcd8ab476"
    },
    "recordings": [
      {
        "position": 1,
        "label": "ARCHIVE I",
        "title": "THE FIRST CRACK",
        "url": "https://suno.com/song/2dfc863c-f1b1-4b19-96f6-9ea1c52ba9fa",
        "archiveSlug": "the-shattered-horizon-archive-01"
      },
      {
        "position": 2,
        "label": "TRACK 1",
        "title": "FAULT LINES",
        "url": "https://suno.com/song/31d8675f-0c0b-4c39-8be0-9c6058a8bd46"
      },
      {
        "position": 3,
        "label": "TRACK 2",
        "title": "ECHOES OF TOMORROW",
        "url": "https://suno.com/song/55630e35-4f10-4f99-884e-00ba2aa14dd1"
      },
      {
        "position": 4,
        "label": "ARCHIVE II",
        "title": "THE MISSING HOURS",
        "url": "https://suno.com/song/b71a5947-bb67-4224-bb07-a32ef88422d3",
        "archiveSlug": "the-shattered-horizon-archive-02"
      },
      {
        "position": 5,
        "label": "TRACK 3",
        "title": "THE SILENT COURT",
        "url": "https://suno.com/song/4d4db365-518a-429f-81c1-43c71336e3ef"
      },
      {
        "position": 6,
        "label": "TRACK 4",
        "title": "BROKEN MERIDIAN",
        "url": "https://suno.com/song/aae07767-6fc8-4425-8e28-627e42df24a0"
      },
      {
        "position": 7,
        "label": "ARCHIVE III",
        "title": "WHEN STARS FORGOT THEIR NAMES",
        "url": "https://suno.com/song/24dfebfb-a898-40ac-bbc8-aa42146044df",
        "archiveSlug": "the-shattered-horizon-archive-03"
      },
      {
        "position": 8,
        "label": "TRACK 5",
        "title": "SIGNAL BEYOND",
        "url": "https://suno.com/song/2bbd263d-758f-4c78-b583-297d45310297"
      },
      {
        "position": 9,
        "label": "TRACK 6",
        "title": "INFINITE DIVIDE",
        "url": "https://suno.com/song/36b4cb85-739e-4f31-a88d-260d8f12d94a"
      },
      {
        "position": 10,
        "label": "ARCHIVE IV",
        "title": "THE DIVIDE",
        "url": "https://suno.com/song/03317e3d-d171-4079-9f79-f1c74a98c1c6",
        "archiveSlug": "the-shattered-horizon-archive-04"
      },
      {
        "position": 11,
        "label": "TRACK 7",
        "title": "GHOST FREQUENCY",
        "url": "https://suno.com/song/67a04417-0ecd-4908-928a-729015ab6ed0"
      },
      {
        "position": 12,
        "label": "TRACK 8",
        "title": "GLASS SKY",
        "url": "https://suno.com/song/56409227-18c0-4264-918a-13557f8c67c2"
      },
      {
        "position": 13,
        "label": "ARCHIVE V",
        "title": "HORIZON ZERO",
        "url": "https://suno.com/song/cddba8a4-034d-4037-b63e-bc782f974512",
        "archiveSlug": "the-shattered-horizon-archive-05"
      },
      {
        "position": 14,
        "label": "TRACK 9",
        "title": "ENTROPY CHOIR",
        "url": "https://suno.com/song/21f9d060-561a-4fab-b06a-85a516303829"
      },
      {
        "position": 15,
        "label": "TRACK 10",
        "title": "ASHES OF CERTAINTY",
        "url": "https://suno.com/song/cdea0cfa-9f91-4089-b6af-161d939ac288"
      },
      {
        "position": 16,
        "label": "ARCHIVE VI",
        "title": "TRANSMISSION LOST",
        "url": "https://suno.com/song/e25ff002-7ceb-4423-92a8-e24123cf4ede",
        "archiveSlug": "the-shattered-horizon-archive-06"
      },
      {
        "position": 17,
        "label": "TRACK 11",
        "title": "THE SHATTERED HORIZON",
        "url": "https://suno.com/song/db402646-e53a-4b6a-b29f-45784a1eadca"
      }
    ]
  },
  "the-path-within": {
    "platforms": {
      "Suno": "https://suno.com/album/d31158ac-a3d7-48ae-af12-5f90d3668f44",
      "Audiomack": "https://audiomack.com/meridiancourt/album/arc-1-awakening-the-path-within",
      "Audius": "https://audius.co/MeridianCourt/album/arc-i-%E2%80%A2-awakening-%E2%80%94-the-path-within"
    },
    "recordings": [
      {
        "position": 1,
        "label": "ARCHIVE I",
        "title": "THE FIRST STEP",
        "url": "https://suno.com/song/906628a0-1cd2-4633-a9a9-e83817459320",
        "archiveSlug": "the-path-within-archive-01"
      },
      {
        "position": 2,
        "label": "TRACK 1",
        "title": "EVERY ENDING BEGINS",
        "url": "https://suno.com/song/020fe962-f9ef-4a45-bd1a-00b7bb652d95"
      },
      {
        "position": 3,
        "label": "TRACK 2",
        "title": "THE ROAD BEYOND",
        "url": "https://suno.com/song/966d5bb4-4a20-46fe-9828-06b7021908fc"
      },
      {
        "position": 4,
        "label": "TRACK 3",
        "title": "ECHOES OF TOMORROW",
        "url": "https://suno.com/song/11bdf280-efd6-448c-875a-484afc94022a"
      },
      {
        "position": 5,
        "label": "TRACK 4",
        "title": "THE MOUNTAIN CALLS",
        "url": "https://suno.com/song/9b6ded99-05f5-41be-b1e7-45e3e2a2e8cc"
      },
      {
        "position": 6,
        "label": "ARCHIVE II",
        "title": "THE SILENT PEAK",
        "url": "https://suno.com/song/569492dd-33c4-48cc-aa83-eca0c13ed1ff",
        "archiveSlug": "the-path-within-archive-02"
      },
      {
        "position": 7,
        "label": "TRACK 5",
        "title": "HALL OF ARCHITECTS",
        "url": "https://suno.com/song/865f6a5e-898e-4255-9e70-6d878a438acf"
      },
      {
        "position": 8,
        "label": "ARCHIVE III",
        "title": "THE FIRST ARCHITECT",
        "url": "https://suno.com/song/7063ce28-a550-414c-954c-4420406f7230",
        "archiveSlug": "the-path-within-archive-03"
      },
      {
        "position": 9,
        "label": "TRACK 6",
        "title": "THE FIRST ARCHITECT",
        "url": "https://suno.com/song/122a0db3-cf58-4ee7-b4fa-d68376aaf8de"
      },
      {
        "position": 10,
        "label": "TRACK 7",
        "title": "THE FIRST SIGNAL",
        "url": "https://suno.com/song/bef8bce5-4e7b-4dd5-bfe1-b83a6452c045"
      },
      {
        "position": 11,
        "label": "ARCHIVE IV",
        "title": "THE MIRROR",
        "url": "https://suno.com/song/b7434330-c208-408a-8789-bae4e86146e5",
        "archiveSlug": "the-path-within-archive-04"
      },
      {
        "position": 12,
        "label": "TRACK 8",
        "title": "BETWEEN TWO WORLDS",
        "url": "https://suno.com/song/d28c6087-fdbc-44de-9846-b930acf49f07"
      },
      {
        "position": 13,
        "label": "TRACK 9",
        "title": "THE PATH WITHIN",
        "url": "https://suno.com/song/4fdeb110-7555-4b18-b87b-b3f9ffbe82e4"
      },
      {
        "position": 14,
        "label": "TRACK 10",
        "title": "THE AWAKENING",
        "url": "https://suno.com/song/89af971a-550f-4148-9885-1c10b0daa4d6"
      },
      {
        "position": 15,
        "label": "ARCHIVE V",
        "title": "THE TURNING",
        "url": "https://suno.com/song/6fcdd9f1-65f1-4664-aab4-ac1f32938293",
        "archiveSlug": "the-path-within-archive-05"
      },
      {
        "position": 16,
        "label": "TRACK 11",
        "title": "BEYOND THE MERIDIAN",
        "url": "https://suno.com/song/65c54310-d5fb-445b-8e71-4f791e22d65c"
      },
      {
        "position": 17,
        "label": "ARCHIVE VI",
        "title": "THE FIRST PAGE",
        "url": "https://suno.com/song/93603dbb-3dab-4220-a4fb-c2758314cf79",
        "archiveSlug": "the-path-within-archive-06"
      }
    ]
  },
  "the-last-architect": {
    "platforms": {
      "Suno": "https://suno.com/album/dc9d2dfb-8293-4781-aede-31581eb57f9c",
      "SoundCloud": "https://soundcloud.com/meridiancourt/sets/the-last-architect",
      "Audiomack": "https://audiomack.com/meridiancourt/album/arc-0-origin-the-last-architect",
      "Audius": "https://audius.co/MeridianCourt/album/arc-%C3%B8-%E2%80%A2-origin-%E2%80%94-the-last-architect"
    },
    "recordings": [
      {
        "position": 1,
        "label": "TRACK 1",
        "title": "BEFORE THE SILENCE",
        "url": "https://suno.com/song/a88c10b9-1da9-4f0e-8e8d-ba8ba72052ad"
      },
      {
        "position": 2,
        "label": "ARCHIVE I",
        "title": "THE GREAT SILENCE",
        "url": "https://suno.com/song/2251d06d-20d1-4c0f-ad52-d4e19e51802f",
        "archiveSlug": "the-last-architect-archive-01"
      },
      {
        "position": 3,
        "label": "TRACK 2",
        "title": "ARCHITECTS OF ETERNITY",
        "url": "https://suno.com/song/f59e7232-94e3-4017-ada3-8c7cc687fc29"
      },
      {
        "position": 4,
        "label": "TRACK 3",
        "title": "THE VOLUNTEER",
        "url": "https://suno.com/song/dc13eb0d-fd55-4da1-aab3-fc19d953e22f"
      },
      {
        "position": 5,
        "label": "ARCHIVE II",
        "title": "THE ASCENSION PROTOCOL",
        "url": "https://suno.com/song/5e513fe9-8f05-45a3-b6f5-7eaca8945a80",
        "archiveSlug": "the-last-architect-archive-02"
      },
      {
        "position": 6,
        "label": "TRACK 4",
        "title": "BECOMING LIGHT",
        "url": "https://suno.com/song/584ce5da-3e6e-4877-b751-38ed55d0c1c7"
      },
      {
        "position": 7,
        "label": "TRACK 5",
        "title": "ONE MILLION SUNRISES",
        "url": "https://suno.com/song/92d49e6e-d8cb-4701-92e1-b1abf6ba0a68"
      },
      {
        "position": 8,
        "label": "TRACK 6",
        "title": "GHOSTS IN THE ENGINE",
        "url": "https://suno.com/song/b18d2dee-32e3-4765-b9fe-98e1108144be"
      },
      {
        "position": 9,
        "label": "ARCHIVE III",
        "title": "THE FRACTURE",
        "url": "https://suno.com/song/1085dc12-730f-46ae-b0e1-594918f91cd2",
        "archiveSlug": "the-last-architect-archive-03"
      },
      {
        "position": 10,
        "label": "TRACK 7",
        "title": "FRACTURED DIVINITY",
        "url": "https://suno.com/song/8b39ce1d-05e8-4477-b4b9-ec443058d2fb"
      },
      {
        "position": 11,
        "label": "TRACK 8",
        "title": "THE LAST WITNESS",
        "url": "https://suno.com/song/410d6a16-748f-4ea1-975d-77fa5b55031b"
      },
      {
        "position": 12,
        "label": "ARCHIVE IV",
        "title": "THE ETERNAL PRISON",
        "url": "https://suno.com/song/ca417ed5-e7a5-48bd-8a91-19b1adce29f9",
        "archiveSlug": "the-last-architect-archive-04"
      },
      {
        "position": 13,
        "label": "TRACK 9",
        "title": "PRISON OF FOREVER",
        "url": "https://suno.com/song/6e8c5d7b-5c75-448e-9cb3-ed3c95dc129d"
      },
      {
        "position": 14,
        "label": "ARCHIVE V",
        "title": "A FAINT SIGNAL",
        "url": "https://suno.com/song/1903daae-2402-4970-88e9-d92060569415",
        "archiveSlug": "the-last-architect-archive-05"
      },
      {
        "position": 15,
        "label": "TRACK 10",
        "title": "SIGNALS THROUGH ETERNITY",
        "url": "https://suno.com/song/7c668291-5d97-4fa0-bf03-2140d5ef34c0"
      },
      {
        "position": 16,
        "label": "ARCHIVE VI",
        "title": "THE FIRST CONTACT",
        "url": "https://suno.com/song/278d9103-cb37-4963-9fb4-4be842c9f709",
        "archiveSlug": "the-last-architect-archive-06"
      },
      {
        "position": 17,
        "label": "TRACK 11",
        "title": "THE FIRST WORD",
        "url": "https://suno.com/song/9234ff80-ecde-46ed-a907-7f8beceab7fa"
      },
      {
        "position": 18,
        "label": "ARCHIVE VII",
        "title": "THE LAST ARCHITECT",
        "url": "https://suno.com/song/fd660189-96a5-446f-bd65-6a7056fba829",
        "archiveSlug": "the-last-architect-archive-07"
      },
      {
        "position": 19,
        "label": "TRACK 12",
        "title": "AUREON RISING",
        "url": "https://suno.com/song/20217fea-87fa-4c41-bd2d-2dbafaa82f05"
      }
    ]
  }
};
export function archiveRecording(slug:string) { return Object.values(listening).flatMap(a=>a.recordings).find(r=>r.archiveSlug===slug); }
