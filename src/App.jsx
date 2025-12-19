import styled from "styled-components";
import Recipes from "./recipes/Recipes";


const Container = styled.div`
display: flex;
flex-direction: column;
align-items: center;
justify-content: center;

min-width: 600px;
margin: 0 auto;
`

function App() {
  return (
    <Container>
      <Recipes></Recipes>
    </Container>
  );
}

export default App;
