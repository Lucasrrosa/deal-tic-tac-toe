
export default function AppContainer({ children }) {
  return (
    <div className="w-screen h-screen flex flex-col justify-start gap-5 pt-10 items-center p-3 bg-gray-300">
      {children}
    </div>
  )
}
