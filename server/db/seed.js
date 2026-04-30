import { getDb, saveDb } from './database.js';

export async function seedDatabase() {
  const db = await getDb();

  const count = db.exec("SELECT COUNT(*) as c FROM polling_booths");
  if (count[0]?.values[0]?.[0] > 0) {
    console.log('Database already seeded.');
    return;
  }

  console.log('Seeding database...');

  const booths = [

    { name: "Govt. Boys Sr. Sec. School, Rajouri Garden", booth_number: "DL-001", address: "Rajouri Garden, West Delhi", city: "Delhi", state: "Delhi", lat: 28.6492, lng: 77.1126, constituency: "West Delhi" },
    { name: "MCD Primary School, Karol Bagh", booth_number: "DL-002", address: "Karol Bagh, Central Delhi", city: "Delhi", state: "Delhi", lat: 28.6519, lng: 77.1909, constituency: "New Delhi" },
    { name: "Sarvodaya Vidyalaya, Lajpat Nagar", booth_number: "DL-003", address: "Lajpat Nagar II, South Delhi", city: "Delhi", state: "Delhi", lat: 28.5700, lng: 77.2373, constituency: "South Delhi" },
    { name: "Govt. School, Chandni Chowk", booth_number: "DL-004", address: "Chandni Chowk, Old Delhi", city: "Delhi", state: "Delhi", lat: 28.6506, lng: 77.2305, constituency: "Chandni Chowk" },
    { name: "Community Centre, Dwarka Sec-12", booth_number: "DL-005", address: "Dwarka Sector 12, South West Delhi", city: "Delhi", state: "Delhi", lat: 28.5921, lng: 77.0337, constituency: "South West Delhi" },
    { name: "Govt. School, Rohini Sec-7", booth_number: "DL-006", address: "Rohini Sector 7, North West Delhi", city: "Delhi", state: "Delhi", lat: 28.7158, lng: 77.1141, constituency: "North West Delhi" },
    { name: "MCD School, Shahdara", booth_number: "DL-007", address: "Shahdara, East Delhi", city: "Delhi", state: "Delhi", lat: 28.6738, lng: 77.2890, constituency: "East Delhi" },
    { name: "Kendriya Vidyalaya, Pragati Vihar", booth_number: "DL-008", address: "Pragati Vihar, New Delhi", city: "Delhi", state: "Delhi", lat: 28.5829, lng: 77.2490, constituency: "New Delhi" },
    { name: "Govt. Girls School, Burari", booth_number: "DL-009", address: "Burari, North Delhi", city: "Delhi", state: "Delhi", lat: 28.7563, lng: 77.2012, constituency: "North East Delhi" },
    { name: "Community Hall, Mehrauli", booth_number: "DL-010", address: "Mehrauli, South Delhi", city: "Delhi", state: "Delhi", lat: 28.5245, lng: 77.1855, constituency: "South Delhi" },

    { name: "BMC School, Andheri East", booth_number: "MH-001", address: "Andheri East, Mumbai", city: "Mumbai", state: "Maharashtra", lat: 19.1197, lng: 72.8464, constituency: "Mumbai North" },
    { name: "Govt. School, Dadar", booth_number: "MH-002", address: "Dadar West, Mumbai", city: "Mumbai", state: "Maharashtra", lat: 19.0176, lng: 72.8426, constituency: "Mumbai South Central" },
    { name: "Municipal School, Bandra", booth_number: "MH-003", address: "Bandra West, Mumbai", city: "Mumbai", state: "Maharashtra", lat: 19.0596, lng: 72.8295, constituency: "Mumbai North West" },
    { name: "Community Centre, Borivali", booth_number: "MH-004", address: "Borivali West, Mumbai", city: "Mumbai", state: "Maharashtra", lat: 19.2307, lng: 72.8567, constituency: "Mumbai North" },
    { name: "Govt. School, Colaba", booth_number: "MH-005", address: "Colaba, South Mumbai", city: "Mumbai", state: "Maharashtra", lat: 18.9067, lng: 72.8147, constituency: "Mumbai South" },
    { name: "BMC School, Kurla", booth_number: "MH-006", address: "Kurla West, Mumbai", city: "Mumbai", state: "Maharashtra", lat: 19.0726, lng: 72.8794, constituency: "Mumbai North East" },
    { name: "Municipal Hall, Ghatkopar", booth_number: "MH-007", address: "Ghatkopar East, Mumbai", city: "Mumbai", state: "Maharashtra", lat: 19.0860, lng: 72.9080, constituency: "Mumbai North East" },
    { name: "Vidya Mandir School, Vile Parle", booth_number: "MH-008", address: "Vile Parle East, Mumbai", city: "Mumbai", state: "Maharashtra", lat: 19.0968, lng: 72.8494, constituency: "Mumbai North West" },

    { name: "Govt. Primary School, Koramangala", booth_number: "KA-001", address: "Koramangala 4th Block, Bangalore", city: "Bangalore", state: "Karnataka", lat: 12.9352, lng: 77.6245, constituency: "Bangalore South" },
    { name: "Community Hall, Jayanagar", booth_number: "KA-002", address: "Jayanagar 4th Block, Bangalore", city: "Bangalore", state: "Karnataka", lat: 12.9259, lng: 77.5838, constituency: "Bangalore South" },
    { name: "Govt. School, Malleshwaram", booth_number: "KA-003", address: "Malleshwaram, Bangalore", city: "Bangalore", state: "Karnataka", lat: 13.0035, lng: 77.5698, constituency: "Bangalore North" },
    { name: "BBMP Community Hall, Whitefield", booth_number: "KA-004", address: "Whitefield, Bangalore", city: "Bangalore", state: "Karnataka", lat: 12.9698, lng: 77.7500, constituency: "Bangalore Rural" },
    { name: "Govt. School, Indiranagar", booth_number: "KA-005", address: "Indiranagar, Bangalore", city: "Bangalore", state: "Karnataka", lat: 12.9719, lng: 77.6412, constituency: "Bangalore Central" },
    { name: "BEL Community Centre, Vidyaranyapura", booth_number: "KA-006", address: "Vidyaranyapura, Bangalore", city: "Bangalore", state: "Karnataka", lat: 13.0550, lng: 77.5533, constituency: "Bangalore North" },

    { name: "Corporation School, T. Nagar", booth_number: "TN-001", address: "T. Nagar, Chennai", city: "Chennai", state: "Tamil Nadu", lat: 13.0418, lng: 80.2341, constituency: "Chennai South" },
    { name: "Govt. School, Mylapore", booth_number: "TN-002", address: "Mylapore, Chennai", city: "Chennai", state: "Tamil Nadu", lat: 13.0339, lng: 80.2677, constituency: "Chennai South" },
    { name: "Community Hall, Anna Nagar", booth_number: "TN-003", address: "Anna Nagar, Chennai", city: "Chennai", state: "Tamil Nadu", lat: 13.0850, lng: 80.2101, constituency: "Chennai North" },
    { name: "Corporation School, Adyar", booth_number: "TN-004", address: "Adyar, Chennai", city: "Chennai", state: "Tamil Nadu", lat: 13.0063, lng: 80.2574, constituency: "Chennai South" },
    { name: "Govt. Hr. Sec. School, Perambur", booth_number: "TN-005", address: "Perambur, Chennai", city: "Chennai", state: "Tamil Nadu", lat: 13.1130, lng: 80.2340, constituency: "Chennai Central" },

    { name: "Govt. School, Park Street", booth_number: "WB-001", address: "Park Street Area, Kolkata", city: "Kolkata", state: "West Bengal", lat: 22.5530, lng: 88.3538, constituency: "Kolkata South" },
    { name: "Municipal School, Howrah", booth_number: "WB-002", address: "Howrah, West Bengal", city: "Kolkata", state: "West Bengal", lat: 22.5958, lng: 88.3105, constituency: "Howrah" },
    { name: "Community Hall, Salt Lake", booth_number: "WB-003", address: "Salt Lake City, Kolkata", city: "Kolkata", state: "West Bengal", lat: 22.5800, lng: 88.4115, constituency: "Kolkata North" },
    { name: "Govt. School, Jadavpur", booth_number: "WB-004", address: "Jadavpur, Kolkata", city: "Kolkata", state: "West Bengal", lat: 22.4976, lng: 88.3693, constituency: "Jadavpur" },
    { name: "KMC School, Behala", booth_number: "WB-005", address: "Behala, Kolkata", city: "Kolkata", state: "West Bengal", lat: 22.4900, lng: 88.3120, constituency: "Kolkata South" },

    { name: "Govt. School, Banjara Hills", booth_number: "TS-001", address: "Banjara Hills, Hyderabad", city: "Hyderabad", state: "Telangana", lat: 17.4156, lng: 78.4347, constituency: "Hyderabad" },
    { name: "GHMC Community Hall, Secunderabad", booth_number: "TS-002", address: "Secunderabad, Hyderabad", city: "Hyderabad", state: "Telangana", lat: 17.4399, lng: 78.4983, constituency: "Secunderabad" },
    { name: "Govt. School, Kukatpally", booth_number: "TS-003", address: "Kukatpally, Hyderabad", city: "Hyderabad", state: "Telangana", lat: 17.4849, lng: 78.3914, constituency: "Medak" },
    { name: "Community Centre, HITEC City", booth_number: "TS-004", address: "HITEC City, Hyderabad", city: "Hyderabad", state: "Telangana", lat: 17.4435, lng: 78.3772, constituency: "Chevella" },
    { name: "Govt. School, Charminar", booth_number: "TS-005", address: "Charminar, Old City, Hyderabad", city: "Hyderabad", state: "Telangana", lat: 17.3616, lng: 78.4747, constituency: "Hyderabad" },

    { name: "Municipal School, Navrangpura", booth_number: "GJ-001", address: "Navrangpura, Ahmedabad", city: "Ahmedabad", state: "Gujarat", lat: 23.0348, lng: 72.5619, constituency: "Ahmedabad East" },
    { name: "Govt. School, Maninagar", booth_number: "GJ-002", address: "Maninagar, Ahmedabad", city: "Ahmedabad", state: "Gujarat", lat: 22.9995, lng: 72.6037, constituency: "Ahmedabad East" },
    { name: "Community Hall, Satellite", booth_number: "GJ-003", address: "Satellite, Ahmedabad", city: "Ahmedabad", state: "Gujarat", lat: 23.0136, lng: 72.5253, constituency: "Ahmedabad West" },

    { name: "PMC School, Shivajinagar", booth_number: "MH-009", address: "Shivajinagar, Pune", city: "Pune", state: "Maharashtra", lat: 18.5314, lng: 73.8446, constituency: "Pune" },
    { name: "Govt. School, Kothrud", booth_number: "MH-010", address: "Kothrud, Pune", city: "Pune", state: "Maharashtra", lat: 18.5074, lng: 73.8077, constituency: "Pune" },

    { name: "Govt. School, C-Scheme", booth_number: "RJ-001", address: "C-Scheme, Jaipur", city: "Jaipur", state: "Rajasthan", lat: 26.9048, lng: 75.7949, constituency: "Jaipur" },
    { name: "Municipal School, Malviya Nagar", booth_number: "RJ-002", address: "Malviya Nagar, Jaipur", city: "Jaipur", state: "Rajasthan", lat: 26.8565, lng: 75.8135, constituency: "Jaipur Rural" },

    { name: "Govt. Inter College, Hazratganj", booth_number: "UP-001", address: "Hazratganj, Lucknow", city: "Lucknow", state: "Uttar Pradesh", lat: 26.8508, lng: 80.9468, constituency: "Lucknow" },
    { name: "Municipal School, Aminabad", booth_number: "UP-002", address: "Aminabad, Lucknow", city: "Lucknow", state: "Uttar Pradesh", lat: 26.8394, lng: 80.9241, constituency: "Lucknow" },

    { name: "Govt. School, New Market", booth_number: "MP-001", address: "New Market, Bhopal", city: "Bhopal", state: "Madhya Pradesh", lat: 23.2332, lng: 77.4197, constituency: "Bhopal" },

    { name: "Govt. School, Boring Road", booth_number: "BR-001", address: "Boring Road, Patna", city: "Patna", state: "Bihar", lat: 25.6093, lng: 85.1376, constituency: "Patna Sahib" },

    { name: "Govt. School, Sector 17", booth_number: "CH-001", address: "Sector 17, Chandigarh", city: "Chandigarh", state: "Chandigarh", lat: 30.7415, lng: 76.7836, constituency: "Chandigarh" },
  ];

  const insertBooth = db.prepare(
    "INSERT INTO polling_booths (name, booth_number, address, city, state, latitude, longitude, constituency) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
  );

  for (const b of booths) {
    insertBooth.run([b.name, b.booth_number, b.address, b.city, b.state, b.lat, b.lng, b.constituency]);
  }
  insertBooth.free();

  const results = [
    { party: "Bharatiya Janata Party", short: "BJP", color: "#FF6B00", seats: 240, votes: 236156699, share: 36.56, alliance: "NDA" },
    { party: "Indian National Congress", short: "INC", color: "#00BFFF", seats: 99, votes: 135169659, share: 21.19, alliance: "INDIA" },
    { party: "Samajwadi Party", short: "SP", color: "#E60000", seats: 37, votes: 29088265, share: 4.54, alliance: "INDIA" },
    { party: "All India Trinamool Congress", short: "TMC", color: "#20C646", seats: 29, votes: 27048297, share: 4.23, alliance: "INDIA" },
    { party: "Dravida Munnetra Kazhagam", short: "DMK", color: "#DD1100", seats: 22, votes: 16775354, share: 2.63, alliance: "INDIA" },
    { party: "Telugu Desam Party", short: "TDP", color: "#FFEF00", seats: 16, votes: 16177590, share: 2.19, alliance: "NDA" },
    { party: "Janata Dal (United)", short: "JD(U)", color: "#003366", seats: 12, votes: 12620433, share: 1.97, alliance: "NDA" },
    { party: "Shiv Sena", short: "SHS", color: "#FF6600", seats: 7, votes: 7301921, share: 1.14, alliance: "NDA" },
    { party: "Nationalist Congress Party", short: "NCP", color: "#1E90FF", seats: 2, votes: 4123867, share: 0.65, alliance: "NDA" },
    { party: "Shiv Sena (UBT)", short: "SHS(UBT)", color: "#FF8C00", seats: 9, votes: 7503678, share: 1.17, alliance: "INDIA" },
    { party: "Nationalist Congress Party (SP)", short: "NCP(SP)", color: "#4169E1", seats: 8, votes: 6327864, share: 0.99, alliance: "INDIA" },
    { party: "Lok Janshakti Party (RV)", short: "LJP(RV)", color: "#0066CC", seats: 5, votes: 4150234, share: 0.65, alliance: "NDA" },
    { party: "YSR Congress Party", short: "YSRCP", color: "#1569C7", seats: 4, votes: 12806970, share: 2.00, alliance: "Others" },
    { party: "Rashtriya Janata Dal", short: "RJD", color: "#008000", seats: 4, votes: 5890782, share: 0.92, alliance: "INDIA" },
    { party: "Communist Party (Marxist)", short: "CPI(M)", color: "#CC0000", seats: 4, votes: 3982612, share: 0.62, alliance: "INDIA" },
    { party: "Aam Aadmi Party", short: "AAP", color: "#0077B6", seats: 3, votes: 4812087, share: 0.75, alliance: "INDIA" },
    { party: "Janata Dal (Secular)", short: "JD(S)", color: "#006400", seats: 2, votes: 3267845, share: 0.51, alliance: "NDA" },
    { party: "Indian Union Muslim League", short: "IUML", color: "#228B22", seats: 3, votes: 2568923, share: 0.40, alliance: "INDIA" },
    { party: "Communist Party of India", short: "CPI", color: "#CC0000", seats: 2, votes: 1345678, share: 0.21, alliance: "INDIA" },
    { party: "Independents", short: "IND", color: "#808080", seats: 7, votes: 18956234, share: 2.97, alliance: "Others" },
    { party: "Others", short: "OTH", color: "#A0A0A0", seats: 28, votes: 45678901, share: 7.15, alliance: "Others" },
  ];

  const insertResult = db.prepare(
    "INSERT INTO election_results (party_name, party_short, party_color, seats_won, total_votes, vote_share, alliance, level) VALUES (?, ?, ?, ?, ?, ?, ?, 'national')"
  );

  for (const r of results) {
    insertResult.run([r.party, r.short, r.color, r.seats, r.votes, r.share, r.alliance]);
  }
  insertResult.free();

  const stateResults = [

    { party: "BJP", color: "#FF6B00", seats: 33, share: 41.37, state: "Uttar Pradesh", alliance: "NDA" },
    { party: "SP", color: "#E60000", seats: 37, share: 33.59, state: "Uttar Pradesh", alliance: "INDIA" },
    { party: "INC", color: "#00BFFF", seats: 6, share: 9.46, state: "Uttar Pradesh", alliance: "INDIA" },
    { party: "BSP", color: "#0000FF", seats: 0, share: 9.39, state: "Uttar Pradesh", alliance: "Others" },
    { party: "Others", color: "#A0A0A0", seats: 4, share: 6.19, state: "Uttar Pradesh", alliance: "Others" },

    { party: "BJP", color: "#FF6B00", seats: 9, share: 26.18, state: "Maharashtra", alliance: "NDA" },
    { party: "SHS", color: "#FF6600", seats: 7, share: 9.79, state: "Maharashtra", alliance: "NDA" },
    { party: "INC", color: "#00BFFF", seats: 13, share: 16.39, state: "Maharashtra", alliance: "INDIA" },
    { party: "SHS(UBT)", color: "#FF8C00", seats: 9, share: 12.48, state: "Maharashtra", alliance: "INDIA" },
    { party: "NCP(SP)", color: "#4169E1", seats: 8, share: 10.18, state: "Maharashtra", alliance: "INDIA" },

    { party: "TMC", color: "#20C646", seats: 29, share: 45.77, state: "West Bengal", alliance: "INDIA" },
    { party: "BJP", color: "#FF6B00", seats: 12, share: 38.73, state: "West Bengal", alliance: "NDA" },
    { party: "INC", color: "#00BFFF", seats: 1, share: 5.67, state: "West Bengal", alliance: "INDIA" },

    { party: "DMK", color: "#DD1100", seats: 22, share: 26.88, state: "Tamil Nadu", alliance: "INDIA" },
    { party: "INC", color: "#00BFFF", seats: 9, share: 12.76, state: "Tamil Nadu", alliance: "INDIA" },
    { party: "BJP", color: "#FF6B00", seats: 0, share: 11.24, state: "Tamil Nadu", alliance: "NDA" },

    { party: "BJP", color: "#FF6B00", seats: 14, share: 49.47, state: "Rajasthan", alliance: "NDA" },
    { party: "INC", color: "#00BFFF", seats: 8, share: 36.91, state: "Rajasthan", alliance: "INDIA" },

    { party: "BJP", color: "#FF6B00", seats: 12, share: 20.59, state: "Bihar", alliance: "NDA" },
    { party: "JD(U)", color: "#003366", seats: 12, share: 20.50, state: "Bihar", alliance: "NDA" },
    { party: "RJD", color: "#008000", seats: 4, share: 16.25, state: "Bihar", alliance: "INDIA" },
    { party: "INC", color: "#00BFFF", seats: 3, share: 7.21, state: "Bihar", alliance: "INDIA" },
    { party: "LJP(RV)", color: "#0066CC", seats: 5, share: 6.53, state: "Bihar", alliance: "NDA" },
  ];

  const insertStateResult = db.prepare(
    "INSERT INTO election_results (party_name, party_short, party_color, seats_won, total_votes, vote_share, alliance, level, state) VALUES (?, ?, ?, ?, ?, ?, ?, 'state', ?)"
  );

  for (const r of stateResults) {
    insertStateResult.run([r.party, r.party, r.color, r.seats, 0, r.share, r.alliance, r.state]);
  }
  insertStateResult.free();

  saveDb();
  console.log('Database seeded successfully!');
}
