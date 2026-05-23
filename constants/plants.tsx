import React from "react";
import Svg, { Circle, Ellipse, Line, Path, Rect } from "react-native-svg";
import { colors } from "./theme";

export type PlantType =
  | "sunflower"
  | "tree"
  | "cactus"
  | "mushroom"
  | "wheat"
  | "flower"
  | "bush"
  | "pine";

export const PLANT_TYPES: PlantType[] = [
  "sunflower",
  "tree",
  "cactus",
  "mushroom",
  "wheat",
  "flower",
  "bush",
  "pine",
];

export function randomPlantType(): PlantType {
  return PLANT_TYPES[Math.floor(Math.random() * PLANT_TYPES.length)];
}

type PlantSvgProps = { size?: number };

export function SunflowerSvg({ size = 40 }: PlantSvgProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40">
      <Rect x={18} y={22} width={4} height={14} fill={colors.leaf} />
      <Circle cx={20} cy={14} r={6} fill={colors.amber} />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const cx = 20 + Math.cos(rad) * 10;
        const cy = 14 + Math.sin(rad) * 10;
        return <Circle key={deg} cx={cx} cy={cy} r={3} fill={colors.sprout} />;
      })}
    </Svg>
  );
}

export function TreeSvg({ size = 40 }: PlantSvgProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40">
      <Rect x={17} y={24} width={6} height={12} fill={colors.bark} />
      <Ellipse cx={20} cy={18} rx={12} ry={10} fill={colors.leaf} />
      <Ellipse cx={20} cy={12} rx={8} ry={7} fill={colors.moss} />
    </Svg>
  );
}

export function CactusSvg({ size = 40 }: PlantSvgProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40">
      <Rect x={17} y={10} width={6} height={24} rx={2} fill={colors.leaf} />
      <Rect x={10} y={16} width={6} height={10} rx={2} fill={colors.sprout} />
      <Rect x={24} y={14} width={6} height={8} rx={2} fill={colors.sprout} />
    </Svg>
  );
}

export function MushroomSvg({ size = 40 }: PlantSvgProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40">
      <Rect x={17} y={20} width={6} height={14} fill={colors.surface} />
      <Ellipse cx={20} cy={16} rx={12} ry={8} fill={colors.danger} />
      <Circle cx={14} cy={14} r={2} fill={colors.surface} />
      <Circle cx={22} cy={12} r={2} fill={colors.surface} />
    </Svg>
  );
}

export function WheatSvg({ size = 40 }: PlantSvgProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40">
      <Line x1={20} y1={34} x2={20} y2={12} stroke={colors.amber} strokeWidth={2} />
      {[10, 14, 18, 22].map((y) => (
        <Ellipse key={y} cx={20} cy={y} rx={4} ry={6} fill={colors.sprout} />
      ))}
    </Svg>
  );
}

export function FlowerSvg({ size = 40 }: PlantSvgProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40">
      <Line x1={20} y1={34} x2={20} y2={18} stroke={colors.leaf} strokeWidth={2} />
      {[0, 72, 144, 216, 288].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const cx = 20 + Math.cos(rad) * 6;
        const cy = 14 + Math.sin(rad) * 6;
        return <Circle key={deg} cx={cx} cy={cy} r={4} fill={colors.sprout} />;
      })}
      <Circle cx={20} cy={14} r={3} fill={colors.amber} />
    </Svg>
  );
}

export function BushSvg({ size = 40 }: PlantSvgProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40">
      <Circle cx={14} cy={22} r={8} fill={colors.leaf} />
      <Circle cx={26} cy={22} r={8} fill={colors.moss} />
      <Circle cx={20} cy={16} r={9} fill={colors.sprout} />
    </Svg>
  );
}

export function PineSvg({ size = 40 }: PlantSvgProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40">
      <Rect x={17} y={28} width={6} height={8} fill={colors.bark} />
      <Path d="M20 6 L32 18 L8 18 Z" fill={colors.moss} />
      <Path d="M20 12 L28 22 L12 22 Z" fill={colors.leaf} />
      <Path d="M20 18 L24 26 L16 26 Z" fill={colors.sprout} />
    </Svg>
  );
}

const PLANT_COMPONENTS: Record<PlantType, React.FC<PlantSvgProps>> = {
  sunflower: SunflowerSvg,
  tree: TreeSvg,
  cactus: CactusSvg,
  mushroom: MushroomSvg,
  wheat: WheatSvg,
  flower: FlowerSvg,
  bush: BushSvg,
  pine: PineSvg,
};

export function PlantIcon({
  type,
  size = 36,
}: {
  type: PlantType;
  size?: number;
}) {
  const Component = PLANT_COMPONENTS[type];
  return <Component size={size} />;
}
