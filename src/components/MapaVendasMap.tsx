
import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface MapaVendasMapProps {
  dadosCidades: Array<{
    cidade: string;
    faturamento: number;
    qtdeClientes: number;
    qtdePedidos: number;
    lat?: number;
    lng?: number;
  }>;
}

const MapaVendasMap = ({ dadosCidades }: MapaVendasMapProps) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [mapboxToken, setMapboxToken] = useState<string>('');
  const [showTokenInput, setShowTokenInput] = useState<boolean>(true);

  const initializeMap = () => {
    if (!mapContainer.current || !mapboxToken.trim()) return;

    try {
      mapboxgl.accessToken = mapboxToken;
      
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/light-v11',
        center: [-47.8822, -15.7942], // Centro do Brasil
        zoom: 4,
      });

      // Adicionar controles de navegação
      map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');

      // Adicionar marcadores para cada cidade
      dadosCidades.forEach((cidade) => {
        if (cidade.lat && cidade.lng) {
          // Criar elemento customizado para o marcador
          const el = document.createElement('div');
          el.className = 'marker';
          el.style.cssText = `
            background-color: #ef4444;
            width: ${Math.max(20, Math.min(50, cidade.faturamento / 100000))}px;
            height: ${Math.max(20, Math.min(50, cidade.faturamento / 100000))}px;
            border-radius: 50%;
            cursor: pointer;
            border: 2px solid #ffffff;
            box-shadow: 0 2px 4px rgba(0,0,0,0.3);
          `;

          // Criar popup
          const popup = new mapboxgl.Popup({ offset: 25 }).setHTML(`
            <div class="p-2">
              <h3 class="font-bold text-lg">${cidade.cidade}</h3>
              <p class="text-sm">Faturamento: R$ ${cidade.faturamento.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
              <p class="text-sm">Clientes: ${cidade.qtdeClientes}</p>
              <p class="text-sm">Pedidos: ${cidade.qtdePedidos}</p>
            </div>
          `);

          // Adicionar marcador ao mapa
          new mapboxgl.Marker(el)
            .setLngLat([cidade.lng, cidade.lat])
            .setPopup(popup)
            .addTo(map.current!);
        }
      });

      setShowTokenInput(false);
    } catch (error) {
      console.error('Erro ao inicializar o mapa:', error);
      alert('Token do Mapbox inválido. Verifique se o token está correto.');
    }
  };

  useEffect(() => {
    return () => {
      map.current?.remove();
    };
  }, []);

  if (showTokenInput) {
    return (
      <div className="h-[400px] flex items-center justify-center bg-muted/50 rounded-lg border-2 border-dashed">
        <div className="text-center space-y-4 p-6 max-w-md">
          <h3 className="text-lg font-semibold">Configure o Mapbox</h3>
          <p className="text-sm text-muted-foreground">
            Para visualizar o mapa, insira seu token público do Mapbox.
            Você pode obtê-lo em{' '}
            <a
              href="https://mapbox.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              mapbox.com
            </a>
          </p>
          <div className="space-y-2">
            <Label htmlFor="mapbox-token">Token Público do Mapbox</Label>
            <Input
              id="mapbox-token"
              type="text"
              placeholder="pk.ey..."
              value={mapboxToken}
              onChange={(e) => setMapboxToken(e.target.value)}
            />
          </div>
          <button
            onClick={initializeMap}
            disabled={!mapboxToken.trim()}
            className="w-full bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Inicializar Mapa
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-[400px] rounded-lg overflow-hidden">
      <div ref={mapContainer} className="absolute inset-0" />
    </div>
  );
};

export default MapaVendasMap;
