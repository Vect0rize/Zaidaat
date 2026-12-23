export const INDIA_STATES_AND_CITIES = [
  {
    state: 'Uttarakhand',
    featured: true,
    cities: [
      'Dehradun',
      'Rishikesh',
      'Haridwar',
      'Nainital',
      'Haldwani',
      'Mussoorie',
      'Roorkee',
      'Rudrapur',
      'Almora',
      'Kashipur',
      'Pithoragarh',
      'Tehri',
    ],
  },
  {
    state: 'Delhi NCR',
    featured: true,
    cities: ['New Delhi', 'Noida', 'Greater Noida', 'Gurgaon', 'Faridabad', 'Ghaziabad'],
  },
  {
    state: 'Maharashtra',
    featured: true,
    cities: ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Thane', 'Navi Mumbai', 'Aurangabad'],
  },
  {
    state: 'Karnataka',
    featured: true,
    cities: ['Bengaluru', 'Mysuru', 'Mangaluru', 'Hubballi-Dharwad', 'Belagavi'],
  },
  {
    state: 'Uttar Pradesh',
    cities: ['Lucknow', 'Ayodhya', 'Varanasi', 'Kanpur', 'Agra', 'Prayagraj', 'Meerut', 'Bareilly'],
  },
  {
    state: 'Rajasthan',
    cities: ['Jaipur', 'Udaipur', 'Jodhpur', 'Kota', 'Ajmer', 'Bikaner'],
  },
  {
    state: 'Gujarat',
    cities: ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Gandhinagar'],
  },
  {
    state: 'Tamil Nadu',
    cities: ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem'],
  },
  {
    state: 'Telangana',
    cities: ['Hyderabad', 'Warangal', 'Nizamabad', 'Khammam'],
  },
  {
    state: 'West Bengal',
    cities: ['Kolkata', 'Siliguri', 'Howrah', 'Durgapur', 'Asansol'],
  },
  {
    state: 'Punjab',
    cities: ['Mohali', 'Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala'],
  },
  {
    state: 'Haryana',
    cities: ['Panchkula', 'Karnal', 'Panipat', 'Sonipat', 'Rohtak', 'Ambala'],
  },
  {
    state: 'Himachal Pradesh',
    cities: ['Shimla', 'Manali', 'Dharamshala', 'Solan', 'Kullu', 'Kasauli'],
  },
  {
    state: 'Madhya Pradesh',
    cities: ['Indore', 'Bhopal', 'Gwalior', 'Jabalpur', 'Ujjain'],
  },
  {
    state: 'Kerala',
    cities: ['Kochi', 'Thiruvananthapuram', 'Kozhikode', 'Thrissur'],
  },
  {
    state: 'Andhra Pradesh',
    cities: ['Visakhapatnam', 'Vijayawada', 'Tirupati', 'Guntur'],
  },
  {
    state: 'Bihar',
    cities: ['Patna', 'Gaya', 'Muzaffarpur', 'Bhagalpur'],
  },
  {
    state: 'Odisha',
    cities: ['Bhubaneswar', 'Cuttack', 'Puri', 'Rourkela'],
  },
  {
    state: 'Assam',
    cities: ['Guwahati', 'Dibrugarh', 'Silchar', 'Jorhat'],
  },
  {
    state: 'Jharkhand',
    cities: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro'],
  },
  {
    state: 'Chhattisgarh',
    cities: ['Raipur', 'Bhilai', 'Bilaspur', 'Korba'],
  },
  {
    state: 'Goa',
    cities: ['Panaji', 'Margao', 'Mapusa', 'Candolim'],
  },
  {
    state: 'Jammu & Kashmir',
    cities: ['Srinagar', 'Jammu', 'Udhampur', 'Katra'],
  },
  {
    state: 'Chandigarh (UT)',
    cities: ['Chandigarh'],
  },
  {
    state: 'Puducherry (UT)',
    cities: ['Puducherry', 'Karaikal'],
  },
  {
    state: 'Ladakh (UT)',
    cities: ['Leh', 'Kargil'],
  },
  {
    state: 'Tripura',
    cities: ['Agartala'],
  },
  {
    state: 'Meghalaya',
    cities: ['Shillong'],
  },
  {
    state: 'Manipur',
    cities: ['Imphal'],
  },
  {
    state: 'Nagaland',
    cities: ['Kohima', 'Dimapur'],
  },
  {
    state: 'Arunachal Pradesh',
    cities: ['Itanagar'],
  },
  {
    state: 'Mizoram',
    cities: ['Aizawl'],
  },
  {
    state: 'Sikkim',
    cities: ['Gangtok'],
  },
  {
    state: 'Andaman & Nicobar (UT)',
    cities: ['Port Blair'],
  },
  {
    state: 'Dadra & Nagar Haveli and Daman & Diu (UT)',
    cities: ['Daman', 'Silvassa'],
  },
  {
    state: 'Lakshadweep (UT)',
    cities: ['Kavaratti'],
  },
];

export const ALL_INDIA_CITIES = INDIA_STATES_AND_CITIES.flatMap((entry) =>
  entry.cities.map((city) => ({ city, state: entry.state }))
);

export const POPULAR_CITY_NAMES = [
  'All India',
  'Dehradun',
  'Rishikesh',
  'Nainital',
  'Haridwar',
  'New Delhi',
  'Noida',
  'Mumbai',
  'Bengaluru',
  'Pune',
  'Hyderabad',
  'Jaipur',
  'Lucknow',
  'Chandigarh',
];
