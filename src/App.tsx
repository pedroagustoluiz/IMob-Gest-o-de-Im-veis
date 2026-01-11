import Button from "./components/Button";

const App = () => {
  return (
    <>
      <header className="p-5 bg-purple-600 text-white font-extrabold text-2xl">
        <h1>IMob Gestão de Imóveis</h1>
      </header>{" "}
      <div className=" h-full flex justify-center items-center">
        <div className="mt-20 bg-zinc-200 p-10 w-1/2 rounded-2xl shadow-2xl shadow-black flex justify-center items-center flex-col gap-3">
          <h1 className="text-2xl text-zinc-600 font-bold text-shadow-black text-shadow-2xs">
            Imóveis Cadastrados:
          </h1>
          <div>
            <Button text="Adicionar" />
            <Button text="Exibir" />
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
