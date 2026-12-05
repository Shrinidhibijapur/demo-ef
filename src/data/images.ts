// Every photo on the site comes from this file. To swap one, replace its URL
// (or drop your own file in /public and use "/your-photo.jpg").
const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

// Real photos of Evolution Fitness (from the gym's Google Maps and FITPASS listings), stored in /public/photos.
export const real = {
  kslStrength: "/photos/ksl-strength-floor.jpg",
  kslCardioWall: "/photos/ksl-cardio-wall.jpg",
  kslCardioRow: "/photos/ksl-cardio-row.jpg",
  kslGroupClass: "/photos/ksl-group-class.jpg",
  kslCommunity: "/photos/ksl-community.jpg",
  kslMainFloor: "/photos/ksl-main-floor.jpg",
  knrFloor: "/photos/knr-floor.jpg",
  knrBuilding: "/photos/knr-building.jpg",
};

export const img = {
  heroLifter: u("1605296867304-46d5465a13f1", 2000),
  dumbbellRack: u("1534438327276-14e5300c3a48"),
  deadlift: u("1517836357463-d25dfeac3438"),
  deadliftAlt: u("1517963879433-6ad2b056d712"),
  battleRopes: u("1599058917212-d750089bc07e"),
  kettlebell: u("1567013127542-490d757e51fc"),
  overheadPress: u("1541534741688-6078c6bfb5c5"),
  pullUp: u("1532029837206-abbe2b7620e3"),
  squatBw: u("1574680096145-d05b474e2155"),
  squatBack: u("1534367610401-9f5ed68180aa"),
  backMuscles: u("1526506118085-60ce8714f8c5"),
  curl: u("1581009146145-b5ef050c2e1e"),
  dumbbellCurl: u("1583454110551-21f2fa2afe61"),
  bodybuilder: u("1611672585731-fa10603fb9e0"),
  dips: u("1530822847156-5df684ec5ee1"),
  chalkBar: u("1595078475328-1ab05d0a6a0e"),
  pushUp: u("1594737625785-a6cbdabd333c"),

  boxingGlovesDark: u("1549719386-74dfcbf7dbed"),
  glovesRed: u("1509255929945-586a420363cf"),
  padWork: u("1517438322307-e67111335449"),
  punch: u("1591117207239-788bf8de6c3b"),
  fighter: u("1622599511051-16f55a1234d0"),

  outdoorGroup: u("1607962837359-5e7e89f86776"),
  stretch: u("1562771379-eafdca7a02f8"),
  restWall: u("1599058945522-28d584b6f0ff"),
  coachAssist: u("1616279969856-759f316a5ac1"),
  groupClass: u("1517130038641-a774d04afb3c"),
  matClass: u("1518611012118-696072aa579a"),
  highKnee: u("1599552683573-9dc48255fe85"),
  bands: u("1584735935682-2f2b69dff9d2"),

  gymWarehouse: u("1623874514711-0f321325f318", 2000),
  gymRedLights: u("1637666062717-1c6bcfa4a4df", 2000),
  gymSquatRacks: u("1596357395217-80de13130e92"),
  benchSpot: u("1584466977773-e625c37cdd50"),
  rackBw: u("1590487988256-9ed24133863e"),
  plateFloor: u("1521805103424-d8f8430e8933"),
  restBench: u("1579758629938-03607ccdbaba"),
  pushUpCap: u("1598971639058-fab3c3109a00"),

  gymDark: u("1593079831268-3381b0db4a77"),
  gymMachines: u("1570829460005-c840387bb1ca"),
  gymBright: u("1540497077202-7c8a3999166f"),
  gymRacks: u("1558611848-73f7eb4001a1"),
  gymFloor: u("1571902943202-507ec2618e8f"),
  dumbbellsBw: u("1544033527-b192daee1f5b"),
};
