import { fullConfig } from "@/tailwind";
import { LinearGradient } from "expo-linear-gradient";
import { TouchableOpacity } from "react-native";

interface GradientButtonProps {
  onPress?: () => void;
  children: React.ReactNode;
  className?: string;
  size: number;
}

const GradientButton = ({
  onPress,
  children,
  className,
  size,
}: GradientButtonProps) => {
  const colorsConfig = fullConfig?.theme?.colors as any;

  return (
    <TouchableOpacity
      className={`rounded-full elevation-2  relative ${className}`}
      style={{ borderRadius: size / 2, width: size, height: size }}
      onPress={onPress}
    >
      <LinearGradient
        colors={[colorsConfig.gradientDark, colorsConfig.gradientLight]}
        className="absolute p-2"
        style={{
          borderRadius: size / 2,
          width: size,
          height: size,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <LinearGradient
          colors={[colorsConfig.gradientLight, colorsConfig.gradientDark]}
          className="p-5"
          style={{
            borderRadius: (size - 2) / 2,
            width: size - 2,
            height: size - 2,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <LinearGradient
            colors={[colorsConfig.gradientDark, colorsConfig.gradientLight]}
            className=" inset-0  justify-center items-center"
            style={{
              borderRadius: (size - 7) / 2,
              width: size - 7,
              height: size - 7,
            }}
          >
            {children}
          </LinearGradient>
        </LinearGradient>
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default GradientButton;
