import GradientButton from "@/components/ui/gradientButton";
import Slider from "@/components/ui/slider";
import { LinearGradient } from "expo-linear-gradient";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react-native";
import { useEffect, useRef, useState } from "react";
import { Image, Text, View } from "react-native";
import colors from "tailwindcss/colors";
import { fullConfig } from "../../tailwind";

export default function HomeScreen() {
  const colorsConfig = fullConfig?.theme?.colors as any;
  const [timeLine, setTimeLine] = useState("137");
  const [value, setValue] = useState(0);
  const [width, setWidth] = useState(0);
  const [trackWidth, setTrackWidth] = useState(0);
  const [play, setPlay] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!play) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    timerRef.current = setInterval(() => {
      setValue((prev) => {
        if (prev >= Number(timeLine)) {
          clearInterval(timerRef.current!);
          timerRef.current = null;
          setPlay(false);
          return prev; // preserve final value
        }
        return prev + 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [play, timeLine]);

  useEffect(() => {
    const newWidth = (value / Number(timeLine)) * trackWidth;
    setWidth(newWidth);
  }, [value, trackWidth]);

  const handlePlay = () => {
    setPlay(!play);
  };

  return (
    <LinearGradient
      colors={[colorsConfig.gradientLight, colorsConfig.gradientDark]}
      className="flex-1 w-full"
    >
      {/* Circular gradient border */}
      <LinearGradient
        colors={[colors.neutral[800], "rgba(154, 52, 18, 0.6)"]}
        style={{ borderRadius: 140 }}
        className="mx-auto mt-10 w-80 h-80 rounded-full p-1 backdrop-blur-lg relative justify-center items-center "
      >
        <View className="h-full w-full rounded-full overflow-hidden border border-transparent">
          <Image
            className="h-full w-full"
            source={require("../../assets/images/background.jpg")}
            resizeMode="cover"
          />
        </View>
      </LinearGradient>
      <View className="mt-8">
        <Text className="text-white text-center text-2xl font-semibold font-">
          Rozana
        </Text>
        <Text className="text-white text-center text-sm">Shreya Ghoshal</Text>
      </View>
      <View className="mt-20 px-8 ">
        <Slider
          width={width}
          setTrackWidth={setTrackWidth}
          value={value}
          timeLine={timeLine}
          setValue={setValue}
        />
      </View>
      <View className="mt-10 px-16 flex-row justify-between items-center">
        <GradientButton size={40}>
          <ChevronLeft color={colorsConfig.brand[500]} />
        </GradientButton>
        <GradientButton size={64} onPress={handlePlay}>
          {play ? (
            <Pause
              color={colorsConfig.brand[500]}
              // fill={colorsConfig.brand[500]}
            />
          ) : (
            <Play
              color={colorsConfig.brand[500]}
              // fill={colorsConfig.brand[500]}
            />
          )}
        </GradientButton>
        <GradientButton size={40}>
          <ChevronRight color={colorsConfig.brand[500]} />
        </GradientButton>
      </View>
    </LinearGradient>
  );
}
