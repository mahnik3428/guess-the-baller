// 100 NBA players, 5 clues each (hard -> easy), tagged by difficulty.
// Difficulty: "easy" (icons), "medium" (familiar stars), "hard" (deep cuts).
// Clue convention:
//   1. Cryptic / draft / era hint
//   2. Career achievement
//   3. Teams played for
//   4. Nickname / position / signature style
//   5. Iconic moment or dead giveaway

window.PLAYERS = [
  // ============================================================
  // EASY — Icons everyone knows
  // ============================================================
  {
    name: "LeBron James",
    difficulty: "easy",
    accept: ["lebron james", "lebron", "king james", "the king", "bron"],
    clues: [
      "I was the #1 overall pick in 2003, straight out of high school in Akron, Ohio.",
      "I'm a 4-time NBA champion and 4-time Finals MVP.",
      "I've played for Cleveland (twice), Miami, and the Lakers.",
      "I'm a 6'9\" forward known as 'King James'.",
      "I'm the NBA's all-time regular-season leading scorer."
    ]
  },
  {
    name: "Stephen Curry",
    difficulty: "easy",
    accept: ["stephen curry", "steph curry", "steph", "curry", "chef curry"],
    clues: [
      "I was drafted 7th overall in 2009 from a small college called Davidson.",
      "I'm a 4-time NBA champion and the league's only unanimous MVP.",
      "I've spent my entire career with the Golden State Warriors.",
      "Listed at 6'2\", I revolutionised the game with deep three-point shooting.",
      "I'm the NBA's all-time leader in three-pointers made."
    ]
  },
  {
    name: "Michael Jordan",
    difficulty: "easy",
    accept: ["michael jordan", "mj", "jordan", "his airness", "air jordan"],
    clues: [
      "I was drafted 3rd overall in 1984 — behind two players you've heard of and one you haven't.",
      "I'm a 6-time NBA champion, 6-time Finals MVP, and 5-time regular-season MVP.",
      "I played for the Chicago Bulls and finished with the Washington Wizards.",
      "I wore #23 — and #45 briefly — and they call me 'His Airness'.",
      "I'm widely considered the greatest basketball player of all time."
    ]
  },
  {
    name: "Kobe Bryant",
    difficulty: "easy",
    accept: ["kobe bryant", "kobe", "black mamba", "mamba"],
    clues: [
      "I was drafted 13th overall in 1996 straight out of Lower Merion High and traded on draft night.",
      "I'm a 5-time NBA champion, 1-time MVP, and 18-time All-Star.",
      "I spent my entire 20-year career with the Los Angeles Lakers.",
      "My nickname is the 'Black Mamba'.",
      "I scored 81 points in a single game vs Toronto in 2006."
    ]
  },
  {
    name: "Shaquille O'Neal",
    difficulty: "easy",
    accept: ["shaquille o'neal", "shaquille oneal", "shaq", "shaquille o neal", "diesel", "the big aristotle"],
    clues: [
      "I was the #1 overall pick in 1992 out of LSU.",
      "I'm a 4-time NBA champion and 3-time Finals MVP.",
      "I played for Orlando, the Lakers, Miami, Phoenix, Cleveland, and Boston.",
      "I'm a 7'1\", 325-pound center — they called me 'Diesel' and 'The Big Aristotle'.",
      "I'm now one of the loudest voices on TNT's 'Inside the NBA'."
    ]
  },
  {
    name: "Kevin Durant",
    difficulty: "easy",
    accept: ["kevin durant", "kd", "durant", "easy money sniper", "slim reaper"],
    clues: [
      "I was drafted 2nd overall in 2007, behind Greg Oden.",
      "I'm a 2-time champion, 2-time Finals MVP, and 1-time regular-season MVP.",
      "I've played for Seattle/OKC, Golden State, Brooklyn, and Phoenix.",
      "I'm a 7-footer with a guard's handle, nicknamed the 'Slim Reaper'.",
      "I won back-to-back rings with Golden State after joining them in 2016 free agency."
    ]
  },
  {
    name: "Giannis Antetokounmpo",
    difficulty: "easy",
    accept: ["giannis antetokounmpo", "giannis", "greek freak", "the greek freak"],
    clues: [
      "I was drafted 15th overall in 2013 with almost no scouting tape from Greece.",
      "I'm a 2-time MVP and a Finals MVP.",
      "I've spent my whole career with the Milwaukee Bucks.",
      "I'm a 6'11\" point-forward whose nickname references both my heritage and my body.",
      "I dropped 50 in the 2021 Finals clincher to bring Milwaukee its first title in 50 years."
    ]
  },
  {
    name: "Magic Johnson",
    difficulty: "easy",
    accept: ["magic johnson", "magic", "earvin johnson", "earvin magic johnson"],
    clues: [
      "I was the #1 overall pick in 1979 after winning a national title at Michigan State.",
      "I'm a 5-time NBA champion, 3-time MVP, and 3-time Finals MVP.",
      "I spent my entire career with the Los Angeles Lakers.",
      "I'm a 6'9\" point guard — half of an iconic 1980s rivalry.",
      "I played all five positions in Game 6 of the 1980 Finals — as a rookie."
    ]
  },
  {
    name: "Larry Bird",
    difficulty: "easy",
    accept: ["larry bird", "bird", "larry legend", "the hick from french lick"],
    clues: [
      "I was drafted 6th overall in 1978, taken as a junior eligible.",
      "I'm a 3-time NBA champion and won three consecutive MVPs (1984-86).",
      "I spent my entire career with the Boston Celtics.",
      "I'm 'Larry Legend' — also 'The Hick from French Lick'.",
      "I dominated the 1980s as half of the legendary rivalry with Magic Johnson."
    ]
  },
  {
    name: "Kareem Abdul-Jabbar",
    difficulty: "easy",
    accept: ["kareem abdul-jabbar", "kareem abdul jabbar", "kareem", "lew alcindor", "abdul-jabbar", "abdul jabbar"],
    clues: [
      "I was the #1 overall pick in 1969 — though I went by a different name then.",
      "I'm a 6-time NBA champion and a 6-time MVP.",
      "I played for the Milwaukee Bucks and the Los Angeles Lakers.",
      "My signature shot was the unblockable skyhook.",
      "I held the NBA's all-time scoring record for nearly 40 years until LeBron passed me."
    ]
  },
  {
    name: "Wilt Chamberlain",
    difficulty: "easy",
    accept: ["wilt chamberlain", "wilt", "chamberlain", "the big dipper", "stilt"],
    clues: [
      "I joined the NBA in 1959 with the Philadelphia Warriors.",
      "I'm a 2-time NBA champion and 4-time MVP.",
      "I played for the Warriors (Philly and SF), the 76ers, and the Lakers.",
      "I'm a 7'1\" center who dominated the 1960s like no one else.",
      "I scored 100 points in a single NBA game on March 2, 1962."
    ]
  },
  {
    name: "Bill Russell",
    difficulty: "easy",
    accept: ["bill russell", "russell"],
    clues: [
      "I was drafted in 1956 and traded to a green-and-white franchise in New England.",
      "I won 11 NBA championships in 13 seasons and was a 5-time MVP.",
      "I played my entire career for the Boston Celtics.",
      "I'm a defensive-minded center who revolutionised shot-blocking.",
      "I have more rings than any player in NBA history."
    ]
  },
  {
    name: "Tim Duncan",
    difficulty: "easy",
    accept: ["tim duncan", "duncan", "the big fundamental"],
    clues: [
      "I was the #1 overall pick in 1997 out of Wake Forest.",
      "I'm a 5-time NBA champion, 2-time MVP, and 3-time Finals MVP.",
      "I spent my entire 19-year career with one franchise in Texas.",
      "My nickname is 'The Big Fundamental' — flashy was never my thing.",
      "I anchored the San Antonio Spurs dynasty as their cornerstone power forward."
    ]
  },
  {
    name: "Dirk Nowitzki",
    difficulty: "easy",
    accept: ["dirk nowitzki", "dirk", "nowitzki"],
    clues: [
      "I was drafted 9th overall in 1998 by Milwaukee and traded to Dallas immediately.",
      "I'm a 1-time NBA champion, MVP, and Finals MVP.",
      "I played all 21 of my NBA seasons with the Dallas Mavericks.",
      "I'm a 7-foot German known for the one-legged fadeaway.",
      "I beat LeBron, Wade, and Bosh's Heat to win it all in 2011."
    ]
  },
  {
    name: "Dwyane Wade",
    difficulty: "easy",
    accept: ["dwyane wade", "wade", "flash", "d wade", "dwade"],
    clues: [
      "I was drafted 5th overall in 2003 out of Marquette.",
      "I'm a 3-time NBA champion and the 2006 Finals MVP.",
      "I played most of my career for the Miami Heat with brief stops in Chicago and Cleveland.",
      "My nickname is 'Flash'.",
      "I dragged Miami back from 2-0 down to win the 2006 Finals averaging 34+ a night."
    ]
  },
  {
    name: "Allen Iverson",
    difficulty: "easy",
    accept: ["allen iverson", "iverson", "ai", "the answer"],
    clues: [
      "I was the #1 overall pick in 1996 out of Georgetown.",
      "I'm a 2001 MVP and 4-time scoring champion.",
      "I spent most of my career with the Philadelphia 76ers.",
      "I'm a 6-foot guard who carried cornrows, sleeves, and the nickname 'The Answer'.",
      "My 2002 'practice?' press conference is one of the most famous rants in sports."
    ]
  },
  {
    name: "Charles Barkley",
    difficulty: "easy",
    accept: ["charles barkley", "barkley", "chuck", "the round mound of rebound", "sir charles"],
    clues: [
      "I was drafted 5th overall in 1984 out of Auburn.",
      "I'm the 1993 MVP and an 11-time All-Star who never won a title.",
      "I played for the 76ers, Suns, and Rockets.",
      "I'm a 6'6\" undersized power forward — 'The Round Mound of Rebound'.",
      "I'm now one of the loudest voices on TNT's 'Inside the NBA'."
    ]
  },
  {
    name: "Hakeem Olajuwon",
    difficulty: "easy",
    accept: ["hakeem olajuwon", "hakeem", "olajuwon", "the dream", "akeem"],
    clues: [
      "I was the #1 overall pick in 1984 — the same draft as Jordan.",
      "I'm a 2-time NBA champion, 2-time Finals MVP, MVP, and 2-time DPOY.",
      "I spent most of my career with the Houston Rockets.",
      "I'm a Nigerian center famous for the 'Dream Shake'.",
      "Young Kobe and a young Kevin Durant both flew to Houston to learn footwork from me."
    ]
  },
  {
    name: "Dennis Rodman",
    difficulty: "easy",
    accept: ["dennis rodman", "rodman", "the worm", "worm"],
    clues: [
      "I was drafted 27th overall in 1986 out of Southeastern Oklahoma State.",
      "I'm a 5-time NBA champion and 2-time Defensive Player of the Year.",
      "I played for the Pistons, Spurs, Bulls, and Lakers.",
      "Nicknamed 'The Worm' — I led the NBA in rebounding for seven straight years.",
      "I'm famous for outrageous hair colors, tattoos, and visiting Kim Jong-un."
    ]
  },
  {
    name: "Vince Carter",
    difficulty: "easy",
    accept: ["vince carter", "carter", "vinsanity", "half man half amazing"],
    clues: [
      "I was drafted 5th overall in 1998 by Golden State and traded to Toronto.",
      "I played 22 NBA seasons — the longest career in league history.",
      "I played for the Raptors, Nets, Magic, Suns, Mavs, Grizzlies, Kings, and Hawks.",
      "I'm 'Half-Man, Half-Amazing' — also 'Vinsanity'.",
      "I leapt clean over 7'2\" Frédéric Weis at the 2000 Olympics."
    ]
  },
  {
    name: "Tracy McGrady",
    difficulty: "easy",
    accept: ["tracy mcgrady", "t-mac", "tmac", "mcgrady"],
    clues: [
      "I was drafted 9th overall in 1997 from Mt. Zion Christian Academy.",
      "I'm a 2-time scoring champion (2003, 2004).",
      "I played for Toronto (with my cousin), Orlando, and Houston (with Yao).",
      "My nickname is 'T-Mac'.",
      "I scored 13 points in 35 seconds to beat the Spurs in 2004."
    ]
  },
  {
    name: "Yao Ming",
    difficulty: "easy",
    accept: ["yao ming", "yao"],
    clues: [
      "I was the #1 overall pick in 2002, the first international #1 with no US college experience.",
      "I'm an 8-time All-Star.",
      "I spent my entire career with the Houston Rockets.",
      "I'm 7'6\" — and I'm Chinese.",
      "I bridged the NBA to a billion fans in Asia and went to the Hall of Fame."
    ]
  },
  {
    name: "Carmelo Anthony",
    difficulty: "easy",
    accept: ["carmelo anthony", "carmelo", "melo"],
    clues: [
      "I was drafted 3rd overall in 2003 — same year as LeBron and Wade.",
      "I'm a 10-time All-Star and the 2013 NBA scoring champion.",
      "I played for the Nuggets, Knicks, Thunder, Rockets, Trail Blazers, and Lakers.",
      "I won a national title at Syracuse as a freshman.",
      "Nicknamed 'Melo' — one of the all-time great pure scorers."
    ]
  },
  {
    name: "Kyrie Irving",
    difficulty: "easy",
    accept: ["kyrie irving", "kyrie", "uncle drew"],
    clues: [
      "I was drafted #1 overall in 2011 out of Duke.",
      "I'm a 2016 NBA champion and 8-time All-Star.",
      "I played for the Cavs, Celtics, Nets, and Mavericks.",
      "I plug Pepsi as 'Uncle Drew'.",
      "I hit the championship-winning three over Curry in 2016 to deliver Cleveland its first title."
    ]
  },

  // ============================================================
  // MEDIUM — Familiar stars
  // ============================================================
  {
    name: "Nikola Jokic",
    difficulty: "medium",
    accept: ["nikola jokic", "jokic", "nikola jokić", "joker", "the joker"],
    clues: [
      "I was selected 41st overall in 2014, during a Taco Bell commercial break.",
      "I'm a 3-time MVP — the lowest-drafted MVP in NBA history.",
      "I play my entire career for the Denver Nuggets.",
      "I'm a Serbian center with point-guard passing instincts.",
      "I won Finals MVP in 2023, leading Denver to its first championship."
    ]
  },
  {
    name: "Luka Doncic",
    difficulty: "medium",
    accept: ["luka doncic", "luka", "luka dončić", "doncic", "dončić"],
    clues: [
      "I was drafted 3rd overall in 2018 after winning EuroLeague MVP at age 19.",
      "I'm a multi-time All-NBA First Team selection and a perennial scoring leader.",
      "I started in Dallas before a stunning February 2025 trade sent me to the Lakers.",
      "I'm a Slovenian point-forward famous for stepback threes and slow-motion craft.",
      "I once scored 73 points in a single regular-season game."
    ]
  },
  {
    name: "Joel Embiid",
    difficulty: "medium",
    accept: ["joel embiid", "embiid", "the process"],
    clues: [
      "I was drafted 3rd overall in 2014 but didn't play my first NBA game until 2016.",
      "I won the 2023 NBA MVP.",
      "I play for the Philadelphia 76ers — fans chant about my long-awaited arrival.",
      "I'm a 7-foot Cameroonian center with a polished face-up game.",
      "I scored 70 points in a single game in January 2024."
    ]
  },
  {
    name: "Jayson Tatum",
    difficulty: "medium",
    accept: ["jayson tatum", "tatum", "jt"],
    clues: [
      "I was drafted 3rd overall in 2017 after one season at Duke.",
      "I'm a 2024 NBA champion and a multi-time All-NBA First Team forward.",
      "I've spent my entire career with the Boston Celtics.",
      "I'm a 6'8\" forward who openly modelled my game on Kobe Bryant.",
      "I led Boston to banner #18 in 2024."
    ]
  },
  {
    name: "Kawhi Leonard",
    difficulty: "medium",
    accept: ["kawhi leonard", "kawhi", "the klaw", "klaw"],
    clues: [
      "I was drafted 15th overall in 2011 by Indiana, then traded to San Antonio.",
      "I'm a 2-time Finals MVP and a 2-time Defensive Player of the Year.",
      "I won titles with two different franchises — the Spurs and the Raptors.",
      "I'm a quiet wing famous for huge hands; my nickname is 'The Klaw'.",
      "My buzzer-beater bounced four times before falling to eliminate Philly in 2019."
    ]
  },
  {
    name: "Damian Lillard",
    difficulty: "medium",
    accept: ["damian lillard", "dame", "dame lillard", "lillard", "dame dolla"],
    clues: [
      "I was drafted 6th overall in 2012 from Weber State.",
      "I'm a 7-time All-Star and once scored 71 points in a single game.",
      "I spent over a decade in Portland before being traded to Milwaukee in 2023.",
      "My nickname is 'Dame Time' — and sometimes 'Logo Lillard'.",
      "I waved goodbye after burying a buzzer-beating logo three over OKC in 2019."
    ]
  },
  {
    name: "Anthony Davis",
    difficulty: "medium",
    accept: ["anthony davis", "ad", "the brow", "davis"],
    clues: [
      "I was the #1 overall pick in 2012 after winning a national title at Kentucky.",
      "I'm a 2020 NBA champion and an annual All-Defensive selection.",
      "I played for New Orleans, then the Lakers, then was traded to Dallas in the 2025 Luka deal.",
      "I'm a 6'10\" big known for elite shot-blocking — and my unibrow.",
      "I was LeBron's championship co-star inside the 2020 Orlando bubble."
    ]
  },
  {
    name: "Devin Booker",
    difficulty: "medium",
    accept: ["devin booker", "booker", "book"],
    clues: [
      "I was drafted 13th overall in 2015 out of Kentucky.",
      "I scored 70 points in a game at age 20.",
      "I've spent my entire career as a Phoenix Sun.",
      "I'm a 6'5\" combo guard with a silky midrange.",
      "I led Phoenix to its first Finals appearance in nearly 30 years in 2021."
    ]
  },
  {
    name: "Ja Morant",
    difficulty: "medium",
    accept: ["ja morant", "ja", "morant"],
    clues: [
      "I was drafted 2nd overall in 2019 out of tiny Murray State.",
      "I won 2020 Rookie of the Year.",
      "I play for the Memphis Grizzlies.",
      "I'm a 6'3\" point guard who throws down dunks people my size shouldn't try.",
      "I served a long suspension in 2023 after flashing a firearm on Instagram Live."
    ]
  },
  {
    name: "Shai Gilgeous-Alexander",
    difficulty: "medium",
    accept: ["shai gilgeous-alexander", "shai gilgeous alexander", "shai", "sga", "gilgeous-alexander"],
    clues: [
      "I was drafted 11th overall in 2018 by Charlotte and immediately traded to the Clippers.",
      "I won the 2024-25 MVP and Finals MVP in the same season.",
      "I play for the Oklahoma City Thunder.",
      "I'm a Canadian guard famous for floaters and footwork.",
      "I led OKC over Indiana to win the 2025 NBA championship."
    ]
  },
  {
    name: "Zion Williamson",
    difficulty: "medium",
    accept: ["zion williamson", "zion", "williamson"],
    clues: [
      "I was the #1 overall pick in 2019 after one season at Duke.",
      "I was an All-Star starter in just my second season despite a delayed debut from injury.",
      "I play for the New Orleans Pelicans.",
      "I'm a 6'6\", 280-pound power forward with rim-rocking athleticism.",
      "My Nike PG sneaker famously exploded on national TV during a college game vs UNC."
    ]
  },
  {
    name: "Chris Paul",
    difficulty: "medium",
    accept: ["chris paul", "cp3", "the point god", "paul"],
    clues: [
      "I was drafted 4th overall in 2005 out of Wake Forest.",
      "I'm a 12-time All-Star and the all-time NBA leader in steals.",
      "I've played for the Hornets, Clippers, Rockets, Thunder, Suns, Warriors, and Spurs.",
      "I'm a point guard nicknamed 'CP3' or 'The Point God'.",
      "I finally reached the NBA Finals in 2021 with the Phoenix Suns."
    ]
  },
  {
    name: "Kevin Garnett",
    difficulty: "medium",
    accept: ["kevin garnett", "kg", "garnett", "the big ticket"],
    clues: [
      "I was drafted 5th overall in 1995 — the first prep-to-pro pick in 20 years.",
      "I'm a 1-time NBA champion, MVP, and Defensive Player of the Year.",
      "I played for Minnesota, Boston, and Brooklyn.",
      "I'm a fiery power forward known as 'The Big Ticket'.",
      "I screamed 'ANYTHING IS POSSIBLE!' after winning Boston's 2008 title."
    ]
  },
  {
    name: "Paul Pierce",
    difficulty: "medium",
    accept: ["paul pierce", "pierce", "the truth"],
    clues: [
      "I was drafted 10th overall in 1998 out of Kansas — and many felt I should have gone higher.",
      "I'm a 2008 NBA champion and Finals MVP.",
      "I spent 15 of my 19 NBA seasons with the Boston Celtics.",
      "Shaq dubbed me 'The Truth'.",
      "I returned in a wheelchair vs the Lakers in the 2008 Finals — then walked it off."
    ]
  },
  {
    name: "Ray Allen",
    difficulty: "medium",
    accept: ["ray allen", "allen", "jesus shuttlesworth", "ray ray"],
    clues: [
      "I was drafted 5th overall in 1996 by Minnesota and traded to Milwaukee on draft night.",
      "I'm a 2-time NBA champion (Boston 2008, Miami 2013).",
      "I played for the Bucks, SuperSonics, Celtics, and Heat.",
      "I starred as Jesus Shuttlesworth in Spike Lee's 'He Got Game'.",
      "My corner three with 5.2 seconds left in Game 6 saved Miami's 2013 title."
    ]
  },
  {
    name: "Steve Nash",
    difficulty: "medium",
    accept: ["steve nash", "nash"],
    clues: [
      "I was drafted 15th overall in 1996 out of Santa Clara — a Canadian afterthought.",
      "I'm a 2-time MVP (2005, 2006).",
      "I played for the Suns, Mavericks, and Lakers.",
      "I'm a 6'3\" pass-first point guard who ran the '7 Seconds or Less' Suns.",
      "I'm a 4-time member of the elite 50-40-90 shooting club."
    ]
  },
  {
    name: "Jason Kidd",
    difficulty: "medium",
    accept: ["jason kidd", "kidd"],
    clues: [
      "I was drafted 2nd overall in 1994 — co-Rookie of the Year that season.",
      "I'm a 2011 NBA champion with Dallas.",
      "I played for the Mavericks, Suns, Nets, and Knicks before coaching in Milwaukee and Dallas.",
      "I'm a triple-double machine — 2nd all-time in regular-season triple-doubles when I retired.",
      "I led the New Jersey Nets to back-to-back Finals in 2002 and 2003."
    ]
  },
  {
    name: "Dwight Howard",
    difficulty: "medium",
    accept: ["dwight howard", "dwight", "howard", "superman"],
    clues: [
      "I was the #1 overall pick in 2004 straight out of high school.",
      "I'm a 3-time Defensive Player of the Year and a 2020 NBA champion.",
      "I played for the Magic, Lakers, Rockets, Hawks, Hornets, Wizards, and 76ers.",
      "My nickname is 'Superman' — I literally wore a cape in the 2008 dunk contest.",
      "I led Orlando to the 2009 NBA Finals."
    ]
  },
  {
    name: "Russell Westbrook",
    difficulty: "medium",
    accept: ["russell westbrook", "westbrook", "russ", "brodie"],
    clues: [
      "I was drafted 4th overall in 2008 out of UCLA.",
      "I'm the 2017 MVP and the all-time leader in triple-doubles.",
      "I've played for OKC, Houston, Washington, the Lakers, the Clippers, and Denver.",
      "I averaged a triple-double for an entire season — and did it multiple times.",
      "I broke Oscar Robertson's career triple-double record in 2021."
    ]
  },
  {
    name: "James Harden",
    difficulty: "medium",
    accept: ["james harden", "harden", "the beard"],
    clues: [
      "I was drafted 3rd overall in 2009 out of Arizona State.",
      "I'm the 2018 MVP and a 3-time scoring champion.",
      "I've played for OKC, Houston, Brooklyn, Philly, and the Clippers.",
      "My signature stepback three — and my beard — defined an era.",
      "I won 2012 Sixth Man of the Year before becoming Houston's MVP-level lead guard."
    ]
  },
  {
    name: "Patrick Ewing",
    difficulty: "medium",
    accept: ["patrick ewing", "ewing"],
    clues: [
      "I was the #1 overall pick in 1985 — the very first NBA Draft Lottery selection.",
      "I'm an 11-time All-Star who never won a championship.",
      "I spent most of my career with the New York Knicks.",
      "I'm a 7-foot center out of Georgetown.",
      "I was a member of the original 1992 Olympic Dream Team."
    ]
  },
  {
    name: "David Robinson",
    difficulty: "medium",
    accept: ["david robinson", "robinson", "the admiral"],
    clues: [
      "I was the #1 overall pick in 1987 — and then served two years in the Navy before debuting.",
      "I'm a 2-time NBA champion, 1995 MVP, and Defensive Player of the Year.",
      "I spent my entire career with the San Antonio Spurs.",
      "My nickname is 'The Admiral'.",
      "I scored 71 points in a 1994 game to clinch the scoring title over Shaq."
    ]
  },
  {
    name: "John Stockton",
    difficulty: "medium",
    accept: ["john stockton", "stockton"],
    clues: [
      "I was drafted 16th overall in 1984 out of Gonzaga — way before Gonzaga was Gonzaga.",
      "I'm the all-time leader in assists.",
      "I spent my entire 19-year career with the Utah Jazz.",
      "I'm a 6'1\" point guard remembered for short shorts and tough screens.",
      "I formed the most prolific pick-and-roll partnership in NBA history with Karl Malone."
    ]
  },
  {
    name: "Karl Malone",
    difficulty: "medium",
    accept: ["karl malone", "malone", "the mailman"],
    clues: [
      "I was drafted 13th overall in 1985 out of Louisiana Tech.",
      "I'm a 2-time MVP who never won a championship.",
      "I played most of my career with the Utah Jazz, finishing with one season in Los Angeles.",
      "My nickname is 'The Mailman' — because I always deliver.",
      "I retired as the NBA's 2nd all-time leading scorer."
    ]
  },
  {
    name: "Scottie Pippen",
    difficulty: "medium",
    accept: ["scottie pippen", "pippen", "pip"],
    clues: [
      "I was drafted 5th overall in 1987 from a tiny school called Central Arkansas.",
      "I'm a 6-time NBA champion — all alongside the same teammate.",
      "I played for the Bulls, Rockets, Trail Blazers, and Bulls again.",
      "I'm a 6'8\" two-way wing — one of the greatest perimeter defenders ever.",
      "I famously refused to enter the final 1.8 seconds of a 1994 Bulls playoff game."
    ]
  },
  {
    name: "Clyde Drexler",
    difficulty: "medium",
    accept: ["clyde drexler", "drexler", "the glide", "clyde the glide"],
    clues: [
      "I was drafted 14th overall in 1983 out of the Houston Cougars' 'Phi Slama Jama' team.",
      "I'm a 1995 NBA champion.",
      "I played for the Portland Trail Blazers and Houston Rockets.",
      "My nickname is 'The Glide' for my smooth athleticism.",
      "I was a member of the original 1992 Olympic Dream Team."
    ]
  },
  {
    name: "Julius Erving",
    difficulty: "medium",
    accept: ["julius erving", "dr j", "dr. j", "doctor j", "erving"],
    clues: [
      "I was drafted in 1972 by Milwaukee but played in the ABA first.",
      "I'm an NBA MVP, NBA champion, and a 3-time ABA champion.",
      "I played for the Virginia Squires, New York Nets, and Philadelphia 76ers.",
      "My nickname is 'Dr. J'.",
      "My 1980 Finals baseline reverse layup vs the Lakers is one of the greatest highlights ever."
    ]
  },
  {
    name: "Isiah Thomas",
    difficulty: "medium",
    accept: ["isiah thomas", "isiah", "zeke", "thomas"],
    clues: [
      "I was drafted 2nd overall in 1981 after winning a national title at Indiana.",
      "I'm a 2-time NBA champion and 1990 Finals MVP.",
      "I spent my entire career with the Detroit Pistons.",
      "I'm a 6'1\" point guard — the leader of the 'Bad Boys' Pistons.",
      "I was famously left off the 1992 Olympic Dream Team."
    ]
  },
  {
    name: "Dikembe Mutombo",
    difficulty: "medium",
    accept: ["dikembe mutombo", "mutombo", "deke"],
    clues: [
      "I was drafted 4th overall in 1991 out of Georgetown.",
      "I'm a 4-time Defensive Player of the Year and 8-time All-Star.",
      "I played for the Nuggets, Hawks, 76ers, Nets, Knicks, and Rockets.",
      "I'm Congolese — and famous for my finger wag after blocking shots.",
      "I led the #8-seed Nuggets to a stunning 1994 upset over the #1 SuperSonics."
    ]
  },
  {
    name: "Pau Gasol",
    difficulty: "medium",
    accept: ["pau gasol", "pau"],
    clues: [
      "I was drafted 3rd overall in 2001 — the first international Rookie of the Year.",
      "I'm a 2-time NBA champion (2009 and 2010).",
      "I played for the Grizzlies, Lakers, Bulls, Spurs, and Bucks.",
      "I'm a 7-foot Spaniard with deft footwork and a smooth hook.",
      "I was Kobe's championship co-star — together we beat the Celtics in 2010."
    ]
  },
  {
    name: "Tony Parker",
    difficulty: "medium",
    accept: ["tony parker", "parker"],
    clues: [
      "I was drafted 28th overall in 2001 out of France.",
      "I'm a 4-time NBA champion and 2007 Finals MVP.",
      "I spent most of my career with the San Antonio Spurs.",
      "I'm a 6-foot French point guard known for the teardrop floater.",
      "I was once married to actress Eva Longoria."
    ]
  },
  {
    name: "Manu Ginobili",
    difficulty: "medium",
    accept: ["manu ginobili", "ginobili", "manu"],
    clues: [
      "I was drafted 57th overall in 1999 — second-to-last pick that year.",
      "I'm a 4-time NBA champion and 2008 Sixth Man of the Year.",
      "I spent my entire career with the San Antonio Spurs.",
      "I'm an Argentine sixth man famous for the Eurostep.",
      "I won an Olympic gold medal in 2004 in Athens."
    ]
  },
  {
    name: "Reggie Miller",
    difficulty: "medium",
    accept: ["reggie miller", "reggie", "miller"],
    clues: [
      "I was drafted 11th overall in 1987 — a year my sister Cheryl already had an Olympic gold.",
      "I'm a 5-time All-Star and was 2nd all-time in three-pointers when I retired.",
      "I spent my entire 18-year career with the Indiana Pacers.",
      "I'm famous for trash-talking Spike Lee at Madison Square Garden.",
      "I scored 8 points in 9 seconds vs the Knicks in the 1995 playoffs."
    ]
  },
  {
    name: "Dominique Wilkins",
    difficulty: "medium",
    accept: ["dominique wilkins", "dominique", "wilkins", "the human highlight reel", "nique"],
    clues: [
      "I was drafted 3rd overall in 1982 out of Georgia.",
      "I'm a 9-time All-Star and the 1986 scoring champion.",
      "I played most of my career for the Atlanta Hawks.",
      "I'm 'The Human Highlight Reel'.",
      "I won the 1985 and 1990 NBA Slam Dunk Contests."
    ]
  },
  {
    name: "Oscar Robertson",
    difficulty: "medium",
    accept: ["oscar robertson", "oscar", "the big o", "big o"],
    clues: [
      "I joined the NBA in 1960 with the Cincinnati Royals.",
      "I'm the 1964 MVP and a 12-time All-Star.",
      "I played for the Cincinnati Royals and Milwaukee Bucks.",
      "I'm 'The Big O' — I averaged a triple-double for an entire season.",
      "My career triple-double record stood for 50+ years until Westbrook broke it."
    ]
  },
  {
    name: "Jerry West",
    difficulty: "medium",
    accept: ["jerry west", "west", "the logo", "mr clutch", "mr. clutch"],
    clues: [
      "I was drafted 2nd overall in 1960.",
      "I'm the 1969 Finals MVP — the only one ever from a losing team.",
      "I spent my entire playing career with the Los Angeles Lakers.",
      "My silhouette is the basis for the NBA logo.",
      "Nicknamed 'Mr. Clutch' — also 'The Logo'."
    ]
  },
  {
    name: "Pete Maravich",
    difficulty: "medium",
    accept: ["pete maravich", "maravich", "pistol pete", "pistol"],
    clues: [
      "I was drafted 3rd overall in 1970 after a record-shattering college career at LSU.",
      "I hold the all-time NCAA scoring record — set without a 3-point line or shot clock.",
      "I played for the Hawks, Jazz, and Celtics.",
      "Nicknamed 'Pistol Pete' — known for floppy socks and showmanship.",
      "I tragically died of a heart attack at age 40 during a pickup game."
    ]
  },
  {
    name: "Chris Bosh",
    difficulty: "medium",
    accept: ["chris bosh", "bosh"],
    clues: [
      "I was drafted 4th overall in 2003.",
      "I'm a 2-time NBA champion and 11-time All-Star.",
      "I played for the Toronto Raptors, then the Miami Heat.",
      "I'm a 6'11\" big who joined LeBron and Wade to form Miami's 'Big Three'.",
      "I grabbed the rebound and kicked it to Ray Allen for the iconic 2013 Finals three."
    ]
  },
  {
    name: "Klay Thompson",
    difficulty: "medium",
    accept: ["klay thompson", "klay", "thompson"],
    clues: [
      "I was drafted 11th overall in 2011 out of Washington State.",
      "I'm a 4-time NBA champion with Golden State.",
      "I played for the Warriors and now the Mavericks.",
      "I'm Curry's 'Splash Brother' shooting partner.",
      "I once scored 37 points in a single quarter vs Sacramento in 2015."
    ]
  },
  {
    name: "Draymond Green",
    difficulty: "medium",
    accept: ["draymond green", "draymond", "green"],
    clues: [
      "I was drafted 35th overall in 2012 — second round.",
      "I'm a 4-time NBA champion and the 2017 Defensive Player of the Year.",
      "I've spent my entire career with the Golden State Warriors.",
      "I'm a versatile defender — the emotional engine of the Warriors dynasty.",
      "I'm famous for technical fouls, ejections, and a popular podcast."
    ]
  },
  {
    name: "Jimmy Butler",
    difficulty: "medium",
    accept: ["jimmy butler", "butler", "jimmy", "jimmy buckets"],
    clues: [
      "I was drafted 30th overall in 2011 — the very last pick of the first round.",
      "I'm a 6-time All-Star known for elevating in the playoffs.",
      "I played for the Bulls, Wolves, 76ers, Heat, and Warriors.",
      "Nicknamed 'Jimmy Buckets' for postseason scoring outbursts.",
      "I famously sold coffee out of my hotel room during the 2020 bubble."
    ]
  },
  {
    name: "Paul George",
    difficulty: "medium",
    accept: ["paul george", "pg", "pg-13", "pg13", "george"],
    clues: [
      "I was drafted 10th overall in 2010 out of Fresno State.",
      "I'm a 9-time All-Star.",
      "I played for the Pacers, Thunder, Clippers, and 76ers.",
      "Nicknamed 'PG-13'.",
      "I suffered a gruesome leg injury during a 2014 Team USA scrimmage."
    ]
  },
  {
    name: "Blake Griffin",
    difficulty: "medium",
    accept: ["blake griffin", "blake", "griffin"],
    clues: [
      "I was the #1 overall pick in 2009 out of Oklahoma.",
      "I'm the 2011 Rookie of the Year and a 6-time All-Star.",
      "I played for the Clippers, Pistons, Nets, and Celtics.",
      "I famously dunked over a Kia in the 2011 Slam Dunk Contest.",
      "I headlined the 'Lob City' Clippers with Chris Paul and DeAndre Jordan."
    ]
  },
  {
    name: "Donovan Mitchell",
    difficulty: "medium",
    accept: ["donovan mitchell", "mitchell", "spida"],
    clues: [
      "I was drafted 13th overall in 2017 out of Louisville.",
      "I'm a 5-time All-Star.",
      "I played for the Utah Jazz before being traded to Cleveland.",
      "Nicknamed 'Spida'.",
      "I once scored 71 points in a single 2023 game."
    ]
  },
  {
    name: "Rudy Gobert",
    difficulty: "medium",
    accept: ["rudy gobert", "gobert", "the stifle tower"],
    clues: [
      "I was drafted 27th overall in 2013 out of France.",
      "I'm a 4-time Defensive Player of the Year.",
      "I now play for the Minnesota Timberwolves after years in Utah.",
      "Nicknamed 'The Stifle Tower' — a 7'1\" rim protector.",
      "I famously caught COVID-19 first in the NBA in March 2020, pausing the league."
    ]
  },
  {
    name: "Bill Walton",
    difficulty: "medium",
    accept: ["bill walton", "walton"],
    clues: [
      "I was the #1 overall pick in 1974 out of UCLA — a back-to-back college champion.",
      "I'm a 1977 NBA champion, 1977 Finals MVP, and 1978 MVP.",
      "I played for the Trail Blazers, Clippers, and Celtics.",
      "A 6'11\" passing center whose career was wrecked by foot injuries.",
      "I became a famously eccentric broadcaster known for surreal non-sequiturs."
    ]
  },

  // ============================================================
  // HARD — Deep cuts for diehards (~30 players)
  // ============================================================
  {
    name: "Robert Horry",
    difficulty: "hard",
    accept: ["robert horry", "horry", "big shot bob", "big shot rob"],
    clues: [
      "I was drafted 11th overall in 1992 out of Alabama.",
      "I'm a 7-time NBA champion — more rings than any non-Celtic.",
      "I played for the Rockets, Suns, Lakers, and Spurs.",
      "Nicknamed 'Big Shot Bob' for my clutch buzzer-beaters.",
      "I hit a buzzer-beating three to win Game 5 of the 2002 Western Conference Finals."
    ]
  },
  {
    name: "Bob Cousy",
    difficulty: "hard",
    accept: ["bob cousy", "cousy", "the houdini of the hardwood"],
    clues: [
      "I joined the NBA in 1950 — selected by the Celtics off a hat draw.",
      "I'm a 6-time NBA champion and the 1957 MVP.",
      "I spent essentially my entire career with the Boston Celtics.",
      "Nicknamed 'The Houdini of the Hardwood' for behind-the-back dribbling.",
      "I was the NBA's first true showman point guard."
    ]
  },
  {
    name: "Elgin Baylor",
    difficulty: "hard",
    accept: ["elgin baylor", "baylor", "elgin"],
    clues: [
      "I was the #1 overall pick in 1958.",
      "I'm an 11-time All-Star — but I never won a championship despite 8 Finals trips.",
      "I spent my entire career with the Lakers (Minneapolis and LA).",
      "I'm a forefather of high-flying basketball — my hangtime predated Jordan's by decades.",
      "I once scored 71 points in a 1960 game — and 61 in a Finals game in 1962."
    ]
  },
  {
    name: "Rick Barry",
    difficulty: "hard",
    accept: ["rick barry", "barry"],
    clues: [
      "I was drafted 4th overall in 1965.",
      "I'm a 1975 NBA champion, Finals MVP, plus an ABA MVP.",
      "I played for the Warriors, Rockets, and ABA teams.",
      "I shot my free throws underhanded — and made them at over 90%.",
      "I'm the only player to lead the NCAA, ABA, and NBA in scoring."
    ]
  },
  {
    name: "George Gervin",
    difficulty: "hard",
    accept: ["george gervin", "gervin", "the iceman", "iceman", "the ice man"],
    clues: [
      "I joined the NBA from the ABA in 1976.",
      "I'm a 4-time NBA scoring champion.",
      "I played most of my NBA career with the San Antonio Spurs.",
      "Nicknamed 'The Iceman' for my cool finger roll.",
      "I scored 33 in a single quarter to clinch the 1978 scoring title over David Thompson."
    ]
  },
  {
    name: "Adrian Dantley",
    difficulty: "hard",
    accept: ["adrian dantley", "dantley"],
    clues: [
      "I was drafted 6th overall in 1976 out of Notre Dame.",
      "I'm a 2-time scoring champion (1981, 1984).",
      "I played for the Lakers, Pacers, Jazz, Pistons, Mavericks, and Bucks.",
      "I'm a 6'5\" forward who lived at the free-throw line.",
      "I was traded to the Pistons for Mark Aguirre mid-season in 1989."
    ]
  },
  {
    name: "Bernard King",
    difficulty: "hard",
    accept: ["bernard king", "king", "bernard"],
    clues: [
      "I was drafted 7th overall in 1977.",
      "I'm the 1985 scoring champion — even though I played only 55 games.",
      "I played for the Nets, Jazz, Warriors, Knicks, and Bullets.",
      "I'm famous for back-to-back 50-point games on Christmas in 1984.",
      "I made an inspirational comeback from a devastating ACL injury."
    ]
  },
  {
    name: "Mitch Richmond",
    difficulty: "hard",
    accept: ["mitch richmond", "richmond", "the rock"],
    clues: [
      "I was drafted 5th overall in 1988 out of Kansas State.",
      "I'm the 1989 Rookie of the Year, a 6-time All-Star, and 1995 All-Star Game MVP.",
      "I played for the Warriors, Kings, Wizards, and Lakers.",
      "I was a member of the 'Run TMC' Warriors with Tim Hardaway and Chris Mullin.",
      "I won my only ring in 2002 as a benchwarmer for the Lakers."
    ]
  },
  {
    name: "Glen Rice",
    difficulty: "hard",
    accept: ["glen rice", "rice", "glen"],
    clues: [
      "I was drafted 4th overall in 1989 out of Michigan, where I won a national title.",
      "I'm the 1997 All-Star Game MVP.",
      "I played for the Heat, Hornets, Lakers, Knicks, Rockets, and Clippers.",
      "I'm a 6'8\" sharpshooter — won a ring with Shaq and Kobe in 2000.",
      "I'm allegedly linked to a relationship with Sarah Palin from her college days."
    ]
  },
  {
    name: "Tim Hardaway",
    difficulty: "hard",
    accept: ["tim hardaway", "tim hardaway sr", "tim hardaway senior", "hardaway"],
    clues: [
      "I was drafted 14th overall in 1989 out of UTEP.",
      "I'm a 5-time All-Star.",
      "I played for the Warriors, Heat, Mavericks, Nuggets, and Pacers.",
      "I'm famous for the 'UTEP Two-Step' — a killer crossover.",
      "I was a member of the 'Run TMC' Warriors trio."
    ]
  },
  {
    name: "Penny Hardaway",
    difficulty: "hard",
    accept: ["penny hardaway", "anfernee hardaway", "penny", "lil penny", "anfernee"],
    clues: [
      "I was drafted 3rd overall in 1993 out of Memphis.",
      "I'm a 4-time All-Star whose career was cut short by knee injuries.",
      "I played for the Magic, Suns, Knicks, and Heat.",
      "My real first name is Anfernee — and I had a Lil Penny puppet sidekick.",
      "I reached the 1995 Finals alongside Shaq before he left for LA."
    ]
  },
  {
    name: "Larry Johnson",
    difficulty: "hard",
    accept: ["larry johnson", "lj", "grandmama"],
    clues: [
      "I was the #1 overall pick in 1991 out of UNLV.",
      "I'm the 1992 Rookie of the Year and a 2-time All-Star.",
      "I played for the Charlotte Hornets and New York Knicks.",
      "I played 'Grandmama' in those famous Converse commercials.",
      "I hit an iconic 4-point play vs the Pacers in the 1999 Eastern Conference Finals."
    ]
  },
  {
    name: "Alonzo Mourning",
    difficulty: "hard",
    accept: ["alonzo mourning", "zo", "mourning", "alonzo"],
    clues: [
      "I was drafted 2nd overall in 1992 out of Georgetown — Patrick Ewing's protégé.",
      "I'm a 2-time Defensive Player of the Year and 2006 NBA champion.",
      "I played for the Hornets, Heat, Nets, and Heat again.",
      "I came back from a kidney transplant to win a title with Miami.",
      "I was nicknamed 'Zo' and was the heart of late-90s Heat teams."
    ]
  },
  {
    name: "Chris Webber",
    difficulty: "hard",
    accept: ["chris webber", "webber", "c-webb", "cwebb"],
    clues: [
      "I was the #1 overall pick in 1993 — traded on draft night to the Warriors.",
      "I'm a 5-time All-Star and a 2001 league rebounding champion.",
      "I played for the Warriors, Bullets, Kings, 76ers, Pistons, and Warriors again.",
      "I'm famous for the cursed Fab Five timeout that wasn't mine to call.",
      "I headlined the early-2000s Sacramento Kings."
    ]
  },
  {
    name: "Jason Williams",
    difficulty: "hard",
    accept: ["jason williams", "white chocolate", "j-will", "jwill", "j williams"],
    clues: [
      "I was drafted 7th overall in 1998 out of Florida.",
      "I'm a 2006 NBA champion with Miami.",
      "I played for the Kings, Grizzlies, Heat, and Magic.",
      "Nicknamed 'White Chocolate' for streetball-style passing.",
      "I threw the famous behind-the-back elbow pass in the 2000 Rookie Game."
    ]
  },
  {
    name: "Brandon Roy",
    difficulty: "hard",
    accept: ["brandon roy", "roy", "b-roy", "broy"],
    clues: [
      "I was drafted 6th overall in 2006 out of Washington.",
      "I'm the 2007 Rookie of the Year and a 3-time All-Star.",
      "I played for the Trail Blazers and briefly the Wolves.",
      "Nicknamed 'B-Roy'.",
      "I was forced to retire at 27 due to a degenerative knee condition (no cartilage left)."
    ]
  },
  {
    name: "Marc Gasol",
    difficulty: "hard",
    accept: ["marc gasol", "marc"],
    clues: [
      "I was drafted 48th overall in 2007 — by the team that had just traded away my older brother.",
      "I'm the 2013 Defensive Player of the Year and a 2019 NBA champion.",
      "I played for the Grizzlies, Raptors, and Lakers.",
      "I'm a Spanish 7-footer with elite passing — anchor of the 'Grit and Grind' Grizzlies.",
      "My brother is also a 2-time NBA champion."
    ]
  },
  {
    name: "Andrei Kirilenko",
    difficulty: "hard",
    accept: ["andrei kirilenko", "kirilenko", "ak-47", "ak47", "ak"],
    clues: [
      "I was drafted 24th overall in 1999 from Russia.",
      "I'm a 1-time All-Star and 1-time All-Defensive First Team selection.",
      "I played most of my career for the Utah Jazz.",
      "Nicknamed 'AK-47' — I wore #47 — a stat-sheet stuffer who once recorded a 5x5.",
      "I'm a Russian forward famous for blocks and steals from the small forward spot."
    ]
  },
  {
    name: "Peja Stojakovic",
    difficulty: "hard",
    accept: ["peja stojakovic", "peja", "stojakovic", "stojaković", "predrag stojakovic"],
    clues: [
      "I was drafted 14th overall in 1996 out of Yugoslavia.",
      "I'm a 3-time All-Star and won the 2002 and 2003 Three-Point Shootouts.",
      "I played for the Kings, Hornets, Raptors, and Mavericks.",
      "I'm a Serbian sharpshooter on the early-2000s Sacramento Kings.",
      "I won my only ring with Dirk's Mavericks in 2011."
    ]
  },
  {
    name: "Vlade Divac",
    difficulty: "hard",
    accept: ["vlade divac", "divac", "vlade"],
    clues: [
      "I was drafted 26th overall in 1989 out of Yugoslavia.",
      "I'm a 1-time All-Star — and the man traded for Kobe Bryant.",
      "I played for the Lakers, Hornets, Kings, and Lakers again.",
      "I'm a Serbian 7-footer known for elite passing and theatrical flopping.",
      "I'm a pioneer European center on the 'Greatest Show on Court' Kings."
    ]
  },
  {
    name: "Toni Kukoc",
    difficulty: "hard",
    accept: ["toni kukoc", "kukoc", "kukoč", "the croatian sensation"],
    clues: [
      "I was drafted 29th overall in 1990 — but didn't join the NBA until 1993.",
      "I'm a 3-time NBA champion and 1996 Sixth Man of the Year.",
      "I played for the Bulls, 76ers, Hawks, and Bucks.",
      "I'm a Croatian forward who finally arrived in Chicago for Jordan's second three-peat.",
      "Drazen Petrovic and MJ both took it personally that the Bulls drafted me."
    ]
  },
  {
    name: "Arvydas Sabonis",
    difficulty: "hard",
    accept: ["arvydas sabonis", "sabonis", "sabas", "arvydas"],
    clues: [
      "I was drafted 24th overall in 1986 — but didn't debut in the NBA until 1995, age 30.",
      "I made the All-Rookie team at age 31.",
      "I played for the Portland Trail Blazers.",
      "I'm a Lithuanian 7'3\" center — many call me the best European of all time.",
      "I dominated international basketball in the 80s before joining the NBA late."
    ]
  },
  {
    name: "Drazen Petrovic",
    difficulty: "hard",
    accept: ["drazen petrovic", "petrovic", "petrović", "drazen"],
    clues: [
      "I was drafted 60th overall in 1986 from Yugoslavia.",
      "I'm a 1993 All-NBA Third Team selection and a 3-time European Player of the Year.",
      "I played for the Trail Blazers and the New Jersey Nets.",
      "I'm a Croatian shooting guard who paved the way for European stars in the NBA.",
      "I tragically died in a 1993 car accident at age 28."
    ]
  },
  {
    name: "Sam Cassell",
    difficulty: "hard",
    accept: ["sam cassell", "cassell", "sam"],
    clues: [
      "I was drafted 24th overall in 1993 out of Florida State.",
      "I'm a 3-time NBA champion (Rockets '94 and '95, Celtics '08).",
      "I played for the Rockets, Suns, Mavs, Bucks, Wolves, Clippers, and Celtics.",
      "I'm famous for my 'big stones' celebration shimmy after big shots.",
      "I'm now a longtime NBA assistant coach."
    ]
  },
  {
    name: "Latrell Sprewell",
    difficulty: "hard",
    accept: ["latrell sprewell", "sprewell", "spree"],
    clues: [
      "I was drafted 24th overall in 1992.",
      "I'm a 4-time All-Star.",
      "I played for the Warriors, Knicks, and Wolves.",
      "I famously choked my coach P.J. Carlesimo at practice in 1997.",
      "I reached the 1999 Finals with the 8-seed Knicks."
    ]
  },
  {
    name: "Stephon Marbury",
    difficulty: "hard",
    accept: ["stephon marbury", "marbury", "starbury", "stephon"],
    clues: [
      "I was drafted 4th overall in 1996 out of Georgia Tech.",
      "I'm a 2-time All-Star.",
      "I played for the Wolves, Nets, Suns, and Knicks.",
      "Nicknamed 'Starbury' — I sold $15 sneakers to be affordable.",
      "I reinvented myself as a megastar in China after my NBA career ended."
    ]
  },
  {
    name: "Andre Iguodala",
    difficulty: "hard",
    accept: ["andre iguodala", "iguodala", "iggy", "andre"],
    clues: [
      "I was drafted 9th overall in 2004 out of Arizona.",
      "I'm a 4-time NBA champion and the 2015 Finals MVP — off the bench.",
      "I played for the 76ers, Nuggets, Warriors (twice), and Heat.",
      "I won Finals MVP without starting a single regular-season game that year.",
      "I'm a member of the 'Hampton 5' Warriors lineup."
    ]
  },
  {
    name: "Tyson Chandler",
    difficulty: "hard",
    accept: ["tyson chandler", "chandler", "tyson"],
    clues: [
      "I was drafted 2nd overall in 2001 straight from high school.",
      "I'm a 2011 NBA champion and 2012 Defensive Player of the Year.",
      "I played for the Bulls, Hornets, Mavericks, Knicks, Suns, Lakers, and Rockets.",
      "I'm a 7-footer who anchored Dirk's championship Mavericks.",
      "I was originally drafted by the Clippers and traded for Elton Brand."
    ]
  },
  {
    name: "Marcus Smart",
    difficulty: "hard",
    accept: ["marcus smart", "smart"],
    clues: [
      "I was drafted 6th overall in 2014 out of Oklahoma State.",
      "I'm the 2022 Defensive Player of the Year — first guard to win since 1996.",
      "I played for the Boston Celtics, then Memphis, then Washington.",
      "I'm a tough, gritty guard known for hustle plays and pink-streaked hair.",
      "I won DPOY despite no one outside Boston believing I'd actually win it."
    ]
  },
  {
    name: "Steve Francis",
    difficulty: "hard",
    accept: ["steve francis", "francis", "stevie franchise"],
    clues: [
      "I was drafted 2nd overall in 1999 — and refused to play for the Grizzlies who picked me.",
      "I'm a 2000 co-Rookie of the Year and 3-time All-Star.",
      "I played for the Rockets, Magic, and Knicks.",
      "Nicknamed 'Stevie Franchise' — an explosive PG out of Maryland.",
      "My career fell apart by age 30 — I played my last NBA game at 30."
    ]
  }
];
