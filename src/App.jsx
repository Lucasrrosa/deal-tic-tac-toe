import AppContainer from "./components/AppContainer"
import Board from "./components/board/Board"
import ColorSelector from "./components/color-select/ColorSelector"
import ScoreSection from "./components/score-section/ScoreSection"
import Title from "./components/Title"
import AppContextProvider from "./contexts/AppContextProvider"

function App() {
  return (
    <AppContextProvider>
      <AppContainer>
        <Title />
        <ScoreSection/>
        <Board />
        <ColorSelector />
      </AppContainer>
    </AppContextProvider>
  )
}

export default App
