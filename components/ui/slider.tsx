import { useRef, useState } from "react";
import { PanResponder, Text, View } from "react-native";
import formatTime from "../formatTime";

interface SliderProps {
  timeLine: string;
  value: number;
  setTrackWidth: (width: number) => void;
  width: number;
  setValue: (value: number) => void;
}

const Slider = ({
  timeLine,
  value,
  setValue,
  setTrackWidth,
  width,
}: SliderProps) => {
  const trackWidthRef = useRef(0);
  const [progress, setProgress] = useState(width);
  const lastProgress = useRef(0);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        lastProgress.current = progress; // capture once
      },
      onPanResponderMove: (_, gesture) => {
        let newWidth = lastProgress.current + gesture.dx;

        // clamp
        newWidth = Math.max(0, Math.min(newWidth, trackWidthRef.current));
        setProgress(newWidth);

        const newValue = Math.round(
          (newWidth / trackWidthRef.current) * Number(timeLine),
        );

        setValue(newValue);
      },
    }),
  ).current;

  return (
    <View className="relative">
      {/* Time labels */}
      <View className="absolute -top-8 right-0">
        <Text className="text-neutral-300">{formatTime(Number(timeLine))}</Text>
      </View>
      <View className="absolute -top-8 left-0">
        <Text className="text-neutral-300">{formatTime(value)}</Text>
      </View>

      {/* Track */}
      <View
        className="rounded-full bg-neutral-400/50 h-2 w-full relative"
        onLayout={(e) => {
          const w = e.nativeEvent.layout.width;
          trackWidthRef.current = w;
          setTrackWidth(w);
        }}
        onStartShouldSetResponder={() => true}
        onResponderGrant={(e) => {
          const x = e.nativeEvent.locationX;

          const newValue = Math.round(
            (x / trackWidthRef.current) * Number(timeLine),
          );

          setValue(newValue);
        }}
      >
        {/* Progress */}
        <View
          className="bg-brand-600/90 rounded-full absolute left-0 top-0 bottom-0"
          style={{ width }}
        >
          {/* Thumb */}
          <View
            {...panResponder.panHandlers}
            className="absolute h-6 w-6 rounded-full bg-neutral-600/90 justify-center items-center -top-2"
            style={{ left: width - 12 }}
          >
            <View className="bg-brand-600/90 h-3 w-3 rounded-full" />
          </View>
        </View>
      </View>
    </View>
  );
};

export default Slider;
