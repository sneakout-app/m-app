import { createTamagui, TamaguiProvider, ScrollView } from 'tamagui';
import { defaultConfig } from '@tamagui/config/v4';
import { CardListing } from 'components/CardListing';
import { StatusBar } from 'expo-status-bar';

import './global.css';

const config = createTamagui(defaultConfig);

export default function App() {
  return (
    <TamaguiProvider config={config}>
      <ScrollView backgroundColor="green" paddingTop="$4">
        <CardListing
          title="The Gourmet Kitchen"
          desc="A delightful fusion of Italian and Mediterranean cuisine with fresh ingredients and authentic flavors."
          address="123 Main Street, Downtown"
          fixedCost="$25"
          timeStart="11:00"
          timeEnd="22:00"
          club="Italian • Mediterranean"
          dietRest={['Vegan', 'Vegetarian', 'Gluten-free']}
          imageUrl="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400"
        />
        <CardListing
          title="Brunch from Ondo's Bakery for filmics."
          desc="Brunch from Ondo’s for incoming students interested in the second showing of the Summer Film Watching Club. Brunch from Ondo’s for incoming students interested in the second showing of the Summer Film Watching Club. Brunch from Ondo’s for incoming students interested in the second showing of the Summer Film Watching Club."
          room="Maize and Blue Auditorium"
          address="Michigan Union, 530 S State St"
          costDown={44}
          costUp={48}
          timeStart="15:30"
          timeEnd="16:00"
          club="Wolvering on wheels"
          imageUrl="https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400"
        />
        <CardListing
          title="Burger Paradise"
          desc="Juicy, handcrafted burgers with the finest ingredients. A burger lover's dream come true."
          address="789 Food Court"
          fixedCost="$15"
          timeStart="11:00"
          timeEnd="22:00"
          club="American • Fast Food"
          imageUrl="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400"
        />
      </ScrollView>
    </TamaguiProvider>
  );
}
