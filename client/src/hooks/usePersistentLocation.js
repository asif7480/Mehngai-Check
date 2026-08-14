import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getLocations } from '../api/locations.api';

export function usePersistentLocation() {
  const [city, setCityState] = useState(() => localStorage.getItem('mc_city') || '');
  const [area, setAreaState] = useState(() => localStorage.getItem('mc_area') || '');

  const { data: locationsRes } = useQuery({
    queryKey: ['locations', 'grouped'],
    queryFn: () => getLocations({ grouped: 'true' }),
  });

  const locations = locationsRes?.data || {};

  const setLocation = (newCity, newArea) => {
    setCityState(newCity);
    setAreaState(newArea);
    if (newCity) {
      localStorage.setItem('mc_city', newCity);
    } else {
      localStorage.removeItem('mc_city');
    }
    if (newArea) {
      localStorage.setItem('mc_area', newArea);
    } else {
      localStorage.removeItem('mc_area');
    }
  };

  return {
    city,
    area,
    setLocation,
    locations,
    cities: Object.keys(locations).map(c => ({ value: c, label: c })),
    getAreasForCity: (c) => c && locations[c] ? locations[c].map(a => ({ value: a.area, label: a.area })) : [],
  };
}
