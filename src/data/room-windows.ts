import type { FloorPlan, PlanRoom, PlanWindow } from '../types/sun'

// Wall edges and openings traced on the 2400 × 1800 PNGs in assets/images/solhagen.
// The front of each plan is the living room facade. Use the listing for its direction
// and outdoor access: some illustrations include a balcony that the listing excludes.
function opening(side: PlanWindow['side'], wall: number, start: number, end: number): PlanWindow {
  return { side, wall, start, end }
}

function box(left: number, top: number, right: number, bottom: number) {
  return `M${left} ${top} H${right} V${bottom} H${left} Z`
}

function room(
  label: string,
  center: PlanRoom['center'],
  outline: string,
  ...windows: PlanWindow[]
): PlanRoom {
  return { label, center, outline, windows }
}

const living = 'Stue og kjøkken'

export const floorPlans: Record<string, FloorPlan> = {
  'A-201': {
    bounds: [435, 238, 1965, 1619],
    rooms: [
      room(living, [886, 931], box(462, 264, 1316, 1593), opening('top', 264, 582, 1197)),
      room('Soverom', [1635, 616], box(1333, 264, 1939, 974), opening('top', 264, 1417, 1852)),
      room('Bad', [1636, 1171], box(1333, 991, 1939, 1353)),
      room('Entré', [1637, 1481], box(1333, 1370, 1939, 1593)),
    ],
  },
  'A-304': {
    bounds: [448, 240, 1953, 1617],
    rooms: [
      room(living, [893, 931], box(470, 262, 1322, 1595), opening('top', 262, 626, 1178)),
      room('Soverom 1', [1633, 542], box(1336, 262, 1931, 827), opening('top', 262, 1405, 1847)),
      room('Soverom 2', [1633, 1046], box(1336, 842, 1931, 1251), opening('right', 1931, 933, 1159)),
      room('Bad', [1727, 1430], box(1550, 1266, 1931, 1595)),
      room('Entré', [1435, 1430, true], box(1336, 1266, 1535, 1595)),
    ],
  },
  'A-502': {
    bounds: [564, 443, 1837, 1617],
    rooms: [
      room(living, [1456, 1032], box(1097, 462, 1815, 1595), opening('top', 462, 1133, 1787)),
      room('Soverom', [831, 764], box(585, 462, 1083, 1068), opening('top', 462, 637, 1027)),
      room('Bad', [832, 1243], box(585, 1082, 1083, 1404)),
      room('Entré', [781, 1507], box(585, 1418, 1083, 1595)),
    ],
  },
  'B-203': {
    bounds: [482, 406, 1919, 1616],
    rooms: [
      room(
        living,
        [1453, 791],
        'M1009 423 H1899 V1157 H1511 V1596 H1009 Z',
        opening('top', 423, 1072, 1192),
        opening('top', 423, 1228, 1867),
      ),
      room('Soverom 1', [746, 669], box(502, 423, 995, 918), opening('top', 423, 541, 836)),
      room('Soverom 2', [746, 1144], box(502, 932, 995, 1358), opening('left', 502, 1038, 1271)),
      room('Bad', [1711, 1383], box(1525, 1170, 1899, 1596)),
      room('Entré', [730, 1484], box(502, 1372, 995, 1596)),
    ],
  },
  'B-405': {
    bounds: [528, 247, 1872, 1615],
    rooms: [
      room(
        living,
        [1410, 763],
        'M966 512 H1855 V1264 H1499 V1597 H1107 V1011 H966 Z',
        opening('top', 512, 992, 1831),
      ),
      room('Soverom 1', [749, 712], box(546, 512, 955, 917), opening('top', 512, 577, 835)),
      room('Soverom 2', [749, 1094], box(546, 928, 955, 1263), opening('left', 546, 984, 1190)),
      room('Soverom 3', [749, 1435], box(546, 1274, 955, 1597), opening('left', 546, 1358, 1517)),
      room('Bad', [1682, 1435], box(1511, 1275, 1855, 1597), opening('right', 1855, 1410, 1499)),
      room('Entré', [1030, 1310, true], box(966, 1022, 1095, 1597)),
      {
        ...room('Balkong', [1411, 378], box(963, 255, 1859, 497), opening('top', 255, 963, 1859)),
        outdoor: true,
      },
    ],
  },
  'B-601': {
    bounds: [582, 451, 1819, 1617],
    rooms: [
      room(living, [1456, 1035], box(1115, 471, 1796, 1595), opening('top', 471, 1152, 1767)),
      room('Soverom', [850, 764], box(605, 471, 1100, 1063), opening('top', 471, 659, 1043)),
      room('Bad', [850, 1236], box(605, 1078, 1100, 1397)),
      room('Entré', [800, 1503], box(605, 1412, 1100, 1595)),
    ],
  },
  'C-302': {
    bounds: [472, 240, 1928, 1617],
    rooms: [
      room(living, [953, 700], 'M495 262 H1415 V1133 H1045 V1595 H495 Z', opening('top', 262, 569, 1387)),
      room('Soverom 1', [1667, 541], box(1429, 262, 1906, 822), opening('top', 262, 1493, 1837)),
      room('Soverom 2', [1668, 1041], box(1429, 837, 1906, 1247), opening('right', 1906, 924, 1179)),
      room('Bad', [1668, 1429], box(1429, 1262, 1906, 1595)),
      room('Entré', [1237, 1371], box(1059, 1148, 1415, 1595)),
    ],
  },
  'C-503': {
    bounds: [360, 240, 2041, 1617],
    rooms: [
      room(living, [1494, 675], 'M970 262 H2018 V1086 H1585 V1595 H970 Z', opening('top', 262, 1005, 1991)),
      room('Soverom 1', [666, 547], box(383, 262, 955, 837), opening('top', 262, 445, 783)),
      room('Soverom 2', [666, 1097], box(383, 852, 955, 1345), opening('left', 383, 926, 1217)),
      room('Bad', [1808, 1347], box(1600, 1102, 2018, 1595)),
      room('Entré', [647, 1476], box(383, 1360, 955, 1595)),
    ],
  },
  'C-603': {
    bounds: [456, 399, 1945, 1616],
    rooms: [
      room(
        living,
        [1460, 783],
        'M997 417 H1924 V1145 H1541 V1596 H997 Z',
        opening('top', 417, 1025, 1892),
        opening('right', 1924, 439, 1114),
      ),
      room('Soverom 1', [727, 669], box(478, 417, 983, 924), opening('top', 417, 531, 831)),
      room('Soverom 2', [727, 1156], box(478, 938, 983, 1374), opening('left', 478, 1005, 1261)),
      room('Bad', [1739, 1377], box(1554, 1158, 1924, 1596)),
      room('Entré', [711, 1492], box(478, 1388, 983, 1596)),
    ],
  },
  'C-801': {
    bounds: [448, 247, 1957, 1614],
    interiorLeft: 629,
    rooms: [
      room(
        living,
        [1069, 764],
        'M636 537 H1507 V994 H1366 V1280 H1043 V1597 H636 Z',
        opening('top', 537, 649, 1496),
        opening('left', 636, 549, 936),
        opening('left', 636, 1016, 1228),
      ),
      room('Soverom 1', [1728, 737], box(1518, 537, 1939, 940), opening('top', 537, 1569, 1887)),
      room('Soverom 2', [1728, 1112], box(1518, 951, 1939, 1279), opening('right', 1939, 987, 1183)),
      room('Soverom 3', [1728, 1444], box(1518, 1291, 1939, 1597), opening('right', 1939, 1349, 1531)),
      room('Bad', [1208, 1444], box(1054, 1291, 1366, 1597), opening('bottom', 1597, 1119, 1239)),
      room('Entré', [1440, 1300, true], box(1377, 1005, 1507, 1597)),
      {
        ...room(
          'Takterrasse',
          [982, 391],
          'M458 255 H1510 V522 H622 V973 H458 Z',
          opening('top', 255, 458, 1510),
          opening('left', 458, 255, 973),
        ),
        outdoor: true,
      },
    ],
  },
}
