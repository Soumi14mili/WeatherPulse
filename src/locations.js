const images = import.meta.glob('./assets/landmarks/**/*.webp', { eager: true, query: '?url', import: 'default' })
const thumbs = import.meta.glob('./assets/thumbs/*.webp', { eager: true, query: '?url', import: 'default' })
const asset = (m, id) => Object.entries(m).find(([k]) => k.endsWith(`/${id}.webp`))?.[1] ?? ''

// State & union-territory capitals (plus Agra), each with a famous local landmark.
const india = [
  ['delhi', 'New Delhi', 'Delhi', 'India Gate', 28.6129, 77.2295, 'fog', 22],
  ['mumbai', 'Mumbai', 'Maharashtra', 'Gateway of India', 18.922, 72.8347, 'partly', 32],
  ['bengaluru', 'Bengaluru', 'Karnataka', 'Vidhana Soudha', 12.9716, 77.5946, 'partly', 25],
  ['kolkata', 'Kolkata', 'West Bengal', 'Victoria Memorial', 22.5726, 88.3639, 'partly', 27],
  ['chennai', 'Chennai', 'Tamil Nadu', 'Kapaleeshwarar Temple', 13.0827, 80.2707, 'storm', 28],
  ['hyderabad', 'Hyderabad', 'Telangana', 'Charminar', 17.385, 78.4867, 'clear', 28],
  ['jaipur', 'Jaipur', 'Rajasthan', 'Hawa Mahal', 26.9124, 75.7873, 'clear', 27],
  ['lucknow', 'Lucknow', 'Uttar Pradesh', 'Rumi Darwaza & Bara Imambara', 26.8467, 80.9462, 'fog', 23],
  ['agra', 'Agra', 'Uttar Pradesh', 'Taj Mahal', 27.1751, 78.0421, 'fog', 24],
  ['amaravati', 'Amaravati', 'Andhra Pradesh', 'Dhyana Buddha Statue', 16.573, 80.3575, 'clear', 29],
  ['itanagar', 'Itanagar', 'Arunachal Pradesh', 'Buddha Vihar Gompa', 27.0844, 93.6053, 'partly', 21],
  ['dispur', 'Dispur', 'Assam', 'Kamakhya Temple', 26.1433, 91.7898, 'fog', 22],
  ['patna', 'Patna', 'Bihar', 'Golghar', 25.5941, 85.1376, 'fog', 24],
  ['raipur', 'Raipur', 'Chhattisgarh', 'Vivekananda Sarovar', 21.2514, 81.6296, 'clear', 27],
  ['panaji', 'Panaji', 'Goa', 'Church of Our Lady of the Immaculate Conception', 15.4909, 73.8278, 'clear', 32],
  ['gandhinagar', 'Gandhinagar', 'Gujarat', 'Akshardham', 23.2156, 72.6369, 'clear', 30],
  ['chandigarh', 'Chandigarh', 'Punjab & Haryana', 'Open Hand Monument', 30.7333, 76.7794, 'fog', 20],
  ['shimla', 'Shimla', 'Himachal Pradesh', 'Christ Church, The Ridge', 31.1048, 77.1734, 'snow', 6],
  ['ranchi', 'Ranchi', 'Jharkhand', 'Jagannath Temple', 23.3441, 85.3096, 'clear', 24],
  ['thiruvananthapuram', 'Thiruvananthapuram', 'Kerala', 'Padmanabhaswamy Temple', 8.5241, 76.9366, 'rain', 29],
  ['bhopal', 'Bhopal', 'Madhya Pradesh', 'Taj-ul-Masajid', 23.2599, 77.4126, 'clear', 26],
  ['imphal', 'Imphal', 'Manipur', 'Kangla Fort', 24.817, 93.9368, 'fog', 20],
  ['shillong', 'Shillong', 'Meghalaya', 'Ward’s Lake', 25.5788, 91.8933, 'rain', 15],
  ['aizawl', 'Aizawl', 'Mizoram', 'Aizawl Ridge', 23.7271, 92.7176, 'cloudy', 20],
  ['kohima', 'Kohima', 'Nagaland', 'Mary Help of Christians Cathedral', 25.6751, 94.1086, 'cloudy', 16],
  ['bhubaneswar', 'Bhubaneswar', 'Odisha', 'Lingaraj Temple', 20.2961, 85.8245, 'partly', 28],
  ['gangtok', 'Gangtok', 'Sikkim', 'Rumtek Monastery', 27.3389, 88.6065, 'cloudy', 13],
  ['agartala', 'Agartala', 'Tripura', 'Ujjayanta Palace', 23.8315, 91.2868, 'fog', 24],
  ['dehradun', 'Dehradun', 'Uttarakhand', 'Forest Research Institute', 30.3165, 78.0322, 'clear', 22],
  ['srinagar', 'Srinagar', 'Jammu & Kashmir', 'Dal Lake', 34.0837, 74.7973, 'clear', 10],
  ['leh', 'Leh', 'Ladakh', 'Leh Palace', 34.1526, 77.5771, 'snow', -2],
  ['portblair', 'Port Blair', 'Andaman & Nicobar', 'Cellular Jail', 11.6234, 92.7265, 'rain', 29],
  ['daman', 'Daman', 'Dadra & Nagar Haveli and Daman & Diu', 'Moti Daman Fort', 20.3974, 72.8328, 'clear', 31],
  ['kavaratti', 'Kavaratti', 'Lakshadweep', 'Kavaratti Lagoon', 10.5626, 72.6369, 'partly', 30],
  ['puducherry', 'Puducherry', 'Puducherry', 'Promenade Beach', 11.9416, 79.8083, 'rain', 28],
]

const world = [
  ['sf', 'San Francisco', 'California, US', 'Golden Gate Bridge', 37.7749, -122.4194, 'fog', 16],
  ['paris', 'Paris', 'Île-de-France, FR', 'Eiffel Tower', 48.8566, 2.3522, 'cloudy', 9],
  ['tokyo', 'Tokyo', 'Kantō, JP', 'Tokyo Tower', 35.6762, 139.6503, 'clear', 14],
  ['london', 'London', 'England, UK', 'Big Ben & Westminster', 51.5074, -0.1278, 'rain', 8],
  ['nyc', 'New York', 'New York, US', 'Statue of Liberty', 40.7128, -74.006, 'snow', 1],
  ['sydney', 'Sydney', 'NSW, AU', 'Sydney Opera House', -33.8688, 151.2093, 'partly', 26],
  ['dubai', 'Dubai', 'Dubai, AE', 'Burj Khalifa', 25.2048, 55.2708, 'clear', 29],
]

const build = (group) => ([id, name, region, landmark, lat, lon, sky, temp]) => ({
  id,
  name,
  region: group === 'india' ? `${region}, IN` : region,
  group,
  landmark,
  image: asset(images, id),
  thumb: asset(thumbs, id),
  lat,
  lon,
  fallback: { sky, temp },
})

export const indiaPlaces = india.map(build('india'))
export const worldPlaces = world.map(build('world'))
export const places = [...indiaPlaces, ...worldPlaces]
export const featuredIds = ['delhi', 'mumbai', 'jaipur', 'kolkata', 'bengaluru', 'agra']
