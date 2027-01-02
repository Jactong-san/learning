// =========================================================================
// Daily Videos List (videos.js)
// -------------------------------------------------------------------------
// To add 5–6 new videos each day:
//   1. Copy one line inside PORTAL_VIDEOS below and paste it at the TOP.
//   2. Give it a unique id (e.g. 'v20261225-01').
//   3. Set date ('YYYY-MM-DD'), title, tag, url, and optional thumb (image URL).
//   4. Save & upload videos.js to GitHub — no need to edit index.html!
//
// How to add a NEW tag:
//   - Just type the new tag name on any video (e.g. tag: 'History').
//   - index.html reads all tags automatically and creates the filter pill!
//   - Optionally add an emoji/color for it in TAG_ICONS inside index.html.
//
// Notes:
//   - Keeping the same `id` preserves each child's Watched & Starred status.
//   - Any unwatched video dated within the last 2 days shows a "NEW" badge.
//   - Leave thumb: '' empty to show the automatic category icon card.
// =========================================================================

window.PORTAL_VIDEOS = [
  { id: 'v20270102225157', date: '2027-01-02', title: 'How your body works - Braces', tag: 'Biology', thumb: '', url: 'https://www.facebook.com/share/r/1FXSwknKR6/?mibextid=wwXIfr'},
  { id: 'v20270102224802', date: '2027-01-02', title: 'Dementia Village Design', tag: 'Architect', thumb: '', url: 'https://www.facebook.com/share/v/1d4Ro33SaH/?mibextid=wwXIfr'},
  { id: 'v20270101231103', date: '2027-01-01', title: 'DELF A1 Listening', tag: 'French', thumb: '', url: 'https://www.facebook.com/share/r/1Exo7zmzRq/?mibextid=wwXIfr'},
  { id: 'v20270101125142', date: '2027-01-01', title: 'How one bee builds a home in solid wood', tag: 'Biology', thumb: '', url: 'https://www.facebook.com/share/v/1CthRhBt9b/?mibextid=wwXIfr'},
  { id: 'v20270101084135', date: '2027-01-01', title: '秦朝兵馬俑', tag: 'History', thumb: '', url: 'https://www.facebook.com/share/v/19BKvwhbPp/?mibextid=wwXIfr'},
  { id: 'v20261231105755', date: '2026-12-31', title: 'DELF A2 - At the Post Office', tag: 'French', thumb: '', url: 'https://www.facebook.com/share/v/1DLc5eDRuz/?mibextid=wwXIfr'},
  { id: 'v20261230234031', date: '2026-12-30', title: 'DELF A1 Listening', tag: 'French', thumb: '', url: 'https://www.facebook.com/share/r/1CYqi6A6fM/?mibextid=wwXIfr'},
  { id: 'v20261230225950', date: '2026-12-30', title: 'Do you like to travel by train?', tag: 'French', thumb: '', url: 'https://www.facebook.com/share/r/1EZNioBT8H/?mibextid=wwXIfr'},
  { id: 'v20261230092858', date: '2026-12-30', title: 'Rhythm Challenge - 02', tag: 'Sports', thumb: '', url: 'https://www.facebook.com/share/r/156Jm6yhbha/?mibextid=wwXIfr'},
  { id: 'v20261229234251', date: '2026-12-29', title: 'The Glass Pyramid in front of the Lourve', tag: 'French', thumb: '', url: 'https://www.facebook.com/share/v/1MBfwik94w/?mibextid=wwXIfr'},
  { id: 'v20261229233829', date: '2026-12-29', title: 'Rhythm Challenge - 01', tag: 'Sports', thumb: '', url: 'https://www.facebook.com/share/r/1A1wzRBL9G/?mibextid=wwXIfr'},
  { id: 'v20261229233412', date: '2026-12-29', title: 'Reelehy is Rooster one of the symbols of France ', tag: 'French', thumb: '', url: 'https://www.facebook.com/share/r/1JSHaPYCmn/?mibextid=wwXIfr'},
  { id: 'v20261229130947', date: '2026-12-29', title: 'If you are a bacterium, tonight there will be a billion of you, unless…', tag: 'Biology', thumb: '', url: 'https://www.facebook.com/share/r/1J1XByVLUp/?mibextid=wwXIfr'},
  { id: 'v20261229130623', date: '2026-12-29', title: 'To fly north from Hong Kong, you have to fly south first. Why?', tag: 'Geography', thumb: '', url: 'https://www.facebook.com/share/r/1ALG8ehtCg/?mibextid=wwXIfr'},
  { id: 'v20261229083948', date: '2026-12-29', title: '4 kinds of autolock and release mechanisms ', tag: 'Engineering', thumb: '', url: 'https://www.facebook.com/share/r/1CuXNoWxxu/?mibextid=wwXIfr'},
  { id: 'v20261229083129', date: '2026-12-29', title: 'Siri Stadium in Los Angeles ', tag: 'Architect', thumb: '', url: 'https://www.facebook.com/share/r/1UVaadgHxi/?mibextid=wwXIfr'},
  { id: 'v20261229001655', date: '2026-12-29', title: 'Dinner - Scallion Chicken', tag: 'Food', thumb: '', url: 'https://www.facebook.com/share/r/1HJkgZrh18/?mibextid=wwXIfr'},
  { id: 'v20261228145708', date: '2026-12-28', title: 'Taipei 101 - You have been there!', tag: 'Architect', thumb: '', url: 'https://www.facebook.com/share/r/1EJp55D5zu/?mibextid=wwXIfr'},
  { id: 'v20261227233531', date: '2026-12-27', title: 'Clementi - How many do you recognize?', tag: 'Music', thumb: '', url: 'https://www.facebook.com/share/r/1E4ykRvRZL/?mibextid=wwXIfr'},
  { id: 'v20261227233320', date: '2026-12-27', title: 'Banana Tree?', tag: 'Biology', thumb: '', url: 'https://www.facebook.com/share/r/1AaqfGRsvK/?mibextid=wwXIfr'},
  { id: 'v20261227225118', date: '2026-12-27', title: 'Real life Quarry Hotel Shanghai', tag: 'Architect', thumb: '', url: 'https://youtube.com/shorts/tdqqeN0K5AE?si=EAftX1O7qSztku7b'},
  { id: 'v20261227224947', date: '2026-12-27', title: 'College Campus Design', tag: 'Architect', thumb: '', url: 'https://www.facebook.com/share/r/1CzWr1msti/?mibextid=wwXIfr'},
  { id: 'v20261227224757', date: '2026-12-27', title: 'Quarry Hotel Shanghai China 上海', tag: 'Architect', thumb: '', url: 'https://www.facebook.com/share/r/1EKx76f3iQ/?mibextid=wwXIfr'},
  { id: 'v20261227200846', date: '2026-12-27', title: 'The Sphere in Las Vegas ', tag: 'Architect', thumb: '', url: 'https://www.facebook.com/share/r/1FjzsaGddq/?mibextid=wwXIfr'},
  { id: 'v20261227094557', date: '2026-12-27', title: 'Interesting Light Photography ', tag: 'Physics', thumb: '', url: 'https://youtube.com/shorts/Ejfipro_oYU?si=yYAWkZz2VJ1ZUhFf'},
  { id: 'v20261227093840', date: '2026-12-27', title: 'Evolution of Double Decker Bus', tag: 'Engineering', thumb: '', url: 'https://www.facebook.com/share/v/1E8uAFLRSU/?mibextid=wwXIfr'},
  { id: 'v20261227093610', date: '2026-12-27', title: 'How the Stadium works?', tag: 'Architect', thumb: '', url: 'https://www.facebook.com/share/r/1FmPr6UafU/?mibextid=wwXIfr'},
  { id: 'v20261226074922', date: '2026-12-26', title: 'Many uses of sugar cane', tag: 'Food', thumb: '', url: 'https://www.facebook.com/share/v/1GHaLXCno1/?mibextid=wwXIfr'},
  { id: 'v20261226074441', date: '2026-12-26', title: 'Air conditioning out of mud and wind', tag: 'Architect', thumb: '', url: 'https://www.facebook.com/share/r/1ARcVwa2zG/?mibextid=wwXIfr'},
  { id: 'v20261226074255', date: '2026-12-26', title: '3 level traffic without traffic light ', tag: 'Engineering', thumb: '', url: 'https://www.facebook.com/share/r/1DF2WrUVDA/?mibextid=wwXIfr'},
  { id: 'v20261226073951', date: '2026-12-26', title: 'How to read your chip name', tag: 'Technology', thumb: '', url: 'https://www.facebook.com/share/v/1DohjY1d2n/?mibextid=wwXIfr'},
  { id: 'v20261226073728', date: '2026-12-26', title: 'Now you have designed a Church!', tag: 'Architect', thumb: '', url: 'https://www.facebook.com/share/r/1DqmaQ3Qag/?mibextid=wwXIfr'},
  { id: 'v20261225142630', date: '2026-12-25', title: 'Baby lion', tag: 'Fun', thumb: '', url: 'https://youtube.com/shorts/8Z-le529iXI?si=xjJjyFiMebuHsU7I'},
  { id: 'v20261225000020', date: '2026-12-25', title: 'Why is Snow White and ice is clear?', tag: 'Physics', thumb: '', url: 'https://www.facebook.com/share/r/1FATPWx8RN/?mibextid=wwXIfr'},
  { id: 'v20261224234921', date: '2026-12-24', title: 'Hong Kong Singapore Housing', tag: 'History', thumb: '', url: 'https://www.facebook.com/share/r/1JeKKCYnnY/?mibextid=wwXIfr'},
  { id: 'v20261224234123', date: '2026-12-24', title: 'Real life - Rottendam’s Cube House at Netherlands', tag: 'Architect', thumb: '', url: 'https://www.facebook.com/share/r/1KZxFuGAf4/?mibextid=wwXIfr'},
  { id: 'v20261224233959', date: '2026-12-24', title: 'Rotterdam’s Cube House', tag: 'Architect', thumb: '', url: 'https://www.facebook.com/share/v/1aRucgG1Ne/?mibextid=wwXIfr'},
  { id: 'v20261224233436', date: '2026-12-24', title: 'Ping Pong at home', tag: 'Sports', thumb: '', url: 'https://www.facebook.com/share/r/1BkrCEk5mY/?mibextid=wwXIfr'},
  { id: 'v20261224233339', date: '2026-12-24', title: 'Singapore Changi Airport', tag: 'Architect', thumb: '', url: 'https://www.facebook.com/share/r/195quoucx9/?mibextid=wwXIfr'},
  { id: 'v20261224225750', date: '2026-12-24', title: 'Hong Kong Zhuhai Macau Bridge', tag: 'Architect', thumb: '', url: 'https://www.facebook.com/share/r/1Cg4sPY4YM/?mibextid=wwXIfr'},
  { id: 'v20261224225408', date: '2026-12-24', title: 'Hyatt Regency @ San Francisco ', tag: 'Architect', thumb: '', url: 'https://www.facebook.com/share/v/1AFLfxh577/?mibextid=wwXIfr'},
  { id: 'v20261224171537', date: '2026-12-24', title: 'Bridges', tag: 'Architect', thumb: '', url: 'https://www.facebook.com/share/v/1A8hBkJ9ea/?mibextid=wwXIfr'},
  { id: 'v20261224163800', date: '2026-12-24', title: 'Active Chicken Farm', tag: 'Architect', thumb: '', url: 'https://youtube.com/shorts/pp2YCWZ3YeY?si=01eHwzU3m_p2r-RR'},
  { id: 'v20261224152549', date: '2026-12-24', title: 'Chicken and Fish Farm', tag: 'Architect', thumb: '', url: 'https://youtube.com/shorts/eeHNU0C7isg?si=0l1nH0ybJvcN24up'},
  { id: 'v20261224151501', date: '2026-12-24', title: 'Amphibious House', tag: 'Architect', thumb: '', url: 'https://www.facebook.com/share/r/1GJzDD5jWg/?mibextid=wwXIfr'},
  { id: 'v20261224-01', date: '2026-12-24', title: '5 key numbers in a home', tag: 'Architect', thumb: '', url: 'https://www.facebook.com/share/r/1MQYCuPbgt/?mibextid=wwXIfr' },
  { id: 'v20261224-02', date: '2026-12-24', title: 'Stramp : integrated staircase + ramp', tag: 'Architect', thumb: '', url: 'https://www.facebook.com/share/r/1ABmkw7bvN/?mibextid=wwXIfr' },
  { id: 'v20261224-03', date: '2026-12-24', title: 'Mountain Dwellings in Copenhagen', tag: 'Architect', thumb: '', url: 'https://www.facebook.com/share/r/1CdsWL321i/?mibextid=wwXIfr' },
  { id: 'v20261224-04', date: '2026-12-24', title: 'What else feels the same in Singapore and Hong Kong?', tag: 'Geography', thumb: '', url: 'https://www.facebook.com/share/r/1CprAPLBBK/?mibextid=wwXIfr' },
  { id: 'v20261224-05', date: '2026-12-24', title: '6 Serves Types, 4 Different Blade Contact Zones', tag: 'Sports', thumb: '', url: 'https://www.facebook.com/share/r/1KnPqA2ZWi/?mibextid=wwXIfr' },
  { id: 'v20261224-06', date: '2026-12-24', title: 'Why HK is full of skyscrapers?', tag: 'Geography', thumb: '', url: 'https://www.facebook.com/share/r/1KqLzUnv1E/?mibextid=wwXIfr' },
  { id: 'v20261224-07', date: '2026-12-24', title: 'Where do you aim when you pee?', tag: 'Physics', thumb: '', url: 'https://www.facebook.com/share/r/1AMuV6MMdv/?mibextid=wwXIfr' },
  { id: 'v20261224-08', date: '2026-12-24', title: 'Hospital design in six moves', tag: 'Architect', thumb: '', url: 'https://www.facebook.com/share/r/1KhSdRnhB9/?mibextid=wwXIfr' },
  { id: 'v20261224-09', date: '2026-12-24', title: 'How can you clean your blood?', tag: 'Biology', thumb: '', url: 'https://www.facebook.com/reel/2283246532225968/?fs=e&mibextid=wwXIfr' }
];
