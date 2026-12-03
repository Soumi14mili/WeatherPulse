import React from 'react';
import {
  Sun, Moon, Cloud, CloudSun, CloudRain, CloudDrizzle,
  CloudSnow, CloudLightning, CloudFog,
} from 'lucide-react';
import { C } from '../../styles/tokens';

/**
 * Maps WMO weather codes and day/night flag to colored Lucide outline icons.
 */
export default function ConditionGlyph({ code, isDay = 1, size = 18 }) {
  const props = { size, strokeWidth: 1.6 };

  if (code === undefined || code === null || code <= 1) {
    return isDay
      ? <Sun {...props} style={{ color: C.ember }} />
      : <Moon {...props} style={{ color: C.sky }} />;
  }
  if (code === 2) return <CloudSun {...props} style={{ color: C.ember }} />;
  if (code === 3) return <Cloud {...props} style={{ color: C.mist }} />;
  if (code === 45 || code === 48) return <CloudFog {...props} style={{ color: C.mist }} />;
  if (code >= 51 && code <= 57) return <CloudDrizzle {...props} style={{ color: C.sky }} />;
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return <CloudSnow {...props} style={{ color: C.frost }} />;
  }
  if (code >= 95) return <CloudLightning {...props} style={{ color: C.violet }} />;
  if (code >= 61 && code <= 82) return <CloudRain {...props} style={{ color: C.sky }} />;
  return <CloudSun {...props} style={{ color: C.ember }} />;
}
