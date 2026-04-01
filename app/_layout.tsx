import { Stack } from "expo-router";
import { createContext, useContext, useState } from 'react';


const ImageContext = createContext<any>(undefined);

export function useFotos(){
  const context = useContext(ImageContext);
  return context;
}


export default function RootLayout() {
  const [fotos, setFotos] = useState<string[]>([]);
  
  const adicionarFoto = (uri: string) => {
    setFotos((prev) => [...prev, uri]);
  };

  return <ImageContext.Provider value={{ fotos, adicionarFoto }}>
    <Stack />
  </ImageContext.Provider>;
}
