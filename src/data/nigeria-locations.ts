/** Nigerian states and major cities/towns — searchable */
export const NIGERIA_LOCATIONS: { state: string; cities: string[] }[] = [
  { state: 'Abia', cities: ['Umuahia', 'Aba', 'Ohafia'] },
  { state: 'Adamawa', cities: ['Yola', 'Mubi', 'Jimeta'] },
  { state: 'Akwa Ibom', cities: ['Uyo', 'Eket', 'Ikot Ekpene'] },
  { state: 'Anambra', cities: ['Awka', 'Onitsha', 'Nnewi'] },
  { state: 'Bauchi', cities: ['Bauchi', 'Azare', 'Misau'] },
  { state: 'Bayelsa', cities: ['Yenagoa', 'Brass', 'Ogbia'] },
  { state: 'Benue', cities: ['Makurdi', 'Gboko', 'Otukpo'] },
  { state: 'Borno', cities: ['Maiduguri', 'Biu', 'Bama'] },
  { state: 'Cross River', cities: ['Calabar', 'Ikom', 'Ogoja'] },
  { state: 'Delta', cities: ['Asaba', 'Warri', 'Sapele', 'Ughelli'] },
  { state: 'Ebonyi', cities: ['Abakaliki', 'Afikpo'] },
  { state: 'Edo', cities: ['Benin City', 'Auchi', 'Ekpoma'] },
  { state: 'Ekiti', cities: ['Ado-Ekiti', 'Ikere'] },
  { state: 'Enugu', cities: ['Enugu', 'Nsukka', 'Oji River'] },
  { state: 'FCT', cities: ['Abuja', 'Gwagwalada', 'Kuje', 'Maitama', 'Garki', 'Wuse'] },
  { state: 'Gombe', cities: ['Gombe', 'Kumo'] },
  { state: 'Imo', cities: ['Owerri', 'Orlu', 'Okigwe'] },
  { state: 'Jigawa', cities: ['Dutse', 'Hadejia'] },
  { state: 'Kaduna', cities: ['Kaduna', 'Zaria', 'Kafanchan'] },
  { state: 'Kano', cities: ['Kano', 'Wudil'] },
  { state: 'Katsina', cities: ['Katsina', 'Daura'] },
  { state: 'Kebbi', cities: ['Birnin Kebbi', 'Argungu'] },
  { state: 'Kogi', cities: ['Lokoja', 'Okene', 'Idah'] },
  { state: 'Kwara', cities: ['Ilorin', 'Offa', 'Lafiagi'] },
  { state: 'Lagos', cities: ['Lagos', 'Ikeja', 'Lekki', 'Victoria Island', 'Ikoyi', 'Yaba', 'Surulere', 'Ajah', 'Badagry', 'Epe'] },
  { state: 'Nasarawa', cities: ['Lafia', 'Keffi'] },
  { state: 'Niger', cities: ['Minna', 'Bida', 'Kontagora'] },
  { state: 'Ogun', cities: ['Abeokuta', 'Sagamu', 'Ijebu Ode', 'Ota'] },
  { state: 'Ondo', cities: ['Akure', 'Ondo', 'Owo'] },
  { state: 'Osun', cities: ['Osogbo', 'Ile-Ife', 'Ilesa'] },
  { state: 'Oyo', cities: ['Ibadan', 'Ogbomoso', 'Oyo'] },
  { state: 'Plateau', cities: ['Jos', 'Bukuru'] },
  { state: 'Rivers', cities: ['Port Harcourt', 'Bonny', 'Eleme', 'Obio-Akpor'] },
  { state: 'Sokoto', cities: ['Sokoto', 'Tambuwal'] },
  { state: 'Taraba', cities: ['Jalingo', 'Wukari'] },
  { state: 'Yobe', cities: ['Damaturu', 'Potiskum'] },
  { state: 'Zamfara', cities: ['Gusau', 'Kaura Namoda'] },
];

export function searchLocations(query: string): { state: string; city: string }[] {
  const q = query.toLowerCase().trim();
  const results: { state: string; city: string }[] = [];
  for (const row of NIGERIA_LOCATIONS) {
    if (!q || row.state.toLowerCase().includes(q)) {
      row.cities.forEach((city) => results.push({ state: row.state, city }));
    } else {
      row.cities.forEach((city) => {
        if (city.toLowerCase().includes(q)) results.push({ state: row.state, city });
      });
    }
  }
  return results;
}

export const ALL_CITIES = NIGERIA_LOCATIONS.flatMap((l) => l.cities);
