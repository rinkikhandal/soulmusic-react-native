const formatTime = (value: number) => {
  const min = Math.floor(value / 60);
  const sec = value - min * 60;

  return `${min}:${sec}`;
};

export default formatTime;
