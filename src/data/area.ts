export interface AreaHighlight {
  label: string
  value: string
}

export interface AreaInfo {
  title: string
  description: string
  highlights: AreaHighlight[]
}

// Example area data for Solhagen. Never fetch real data.
export const areaInfo: AreaInfo = {
  title: 'Om området · Solhagen',
  description:
    'Solhagen ligger sentralt med kort gangavstand til kollektivtransport, dagligvare og grøntområder. Bygg A og B vender mot park og gårdsrom, mens bygg C har utsikt mot fjorden.',
  highlights: [
    { label: 'Kollektiv', value: '3 min gange til buss og trikk' },
    { label: 'Dagligvare', value: '4 min gange til nærmeste butikk' },
    { label: 'Grøntområde', value: 'Park rett ved bygg A og B' },
    { label: 'Parkering', value: 'Sykkelparkering i kjeller, gjesteparkering ute' },
  ],
}
