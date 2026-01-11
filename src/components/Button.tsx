interface ButtonProps {
  text: string;
}

const Button = ({ text }: ButtonProps) => {
  return (
    <button className="bg-purple-600 border-2 rounded-2xl font-bold text-white px-4 py-2 hover:bg-purple-400 cursor-pointer">
      {text}
    </button>
  );
};

export default Button;
