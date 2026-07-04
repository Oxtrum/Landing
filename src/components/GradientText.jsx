export default function GradientText({ children, colors = ['#1CC6C6', '#3FE0DF', '#0E7C7C', '#3FE0DF', '#1CC6C6'], animationSpeed = 8, style, ...rest }) {
  return (
    <span style={{
      display: 'inline-block',
      backgroundImage: `linear-gradient(to right, ${colors.join(', ')})`,
      backgroundSize: '300% 100%', WebkitBackgroundClip: 'text', backgroundClip: 'text',
      color: 'transparent', WebkitTextFillColor: 'transparent',
      paddingBottom: '0.15em', marginBottom: '-0.15em',
      animation: `ox-gradient-text ${animationSpeed}s linear infinite`,
      ...style,
    }} {...rest}>
      {children}
    </span>
  );
}
