import recipes from "./recipes.json";
import styled from "styled-components";
import { LuAlarmClock } from "react-icons/lu";
import { FaChartPie } from "react-icons/fa6";
import { BsBarChartFill } from "react-icons/bs";

const FoodContainer = styled.div`
  display: flex;
  gap: 20px;
  justify-content: center;
`;

const FoodItem = styled.div`
  border: 1px solid #ddd;
  padding: 20px;
  border-radius: 8px;
`;

const FoodName = styled.h2`
  margin: 10px 0;
`;

const FoodImg = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
`;

const ItemSpec = styled.div`
  display: flex;
  gap: 15px;
  margin-bottom: 15px;
`;

const FoodDiff = styled.div``;
const FoodDiffTitle = styled.h3`
  margin: 10px 0;
`;

const FoodDiffs = styled.div`
  display: flex;
  gap: 10px;
`;

const DifficultyBadge = styled.span`
  padding: 8px 16px;
  border-radius: 20px;
  background-color: #292929ff; 
  color: #888;
  cursor: default;
  font-size: 14px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
  font-weight: bold;
  
  &.active {
    background-color: #f0f0f0; /
    color: white; 

  }
`;

const DiffIcon = styled.span`
  display: flex;
  align-items: center;
  gap: 5px;
`;


function RecipeItem({ name, time, servings, calories, difficulty, image }) {
  return (
    <FoodItem>
      <FoodImg src={image} alt={name} />
      <FoodName>{name}</FoodName>

      <ItemSpec>
        <DiffIcon>
          {" "}
          <LuAlarmClock /> {time} min{" "}
        </DiffIcon>
        <DiffIcon>
          {" "}
          <FaChartPie /> {servings} servings{" "}
        </DiffIcon>
        <DiffIcon>
          {" "}
          <BsBarChartFill /> {calories} calories{" "}
        </DiffIcon>
      </ItemSpec>

      <FoodDiff>
        <FoodDiffTitle> Difficulty </FoodDiffTitle>
        <FoodDiffs>
          <DifficultyBadge className={difficulty === 0 ? "active" : ""}>
            Easy
          </DifficultyBadge>

          <DifficultyBadge className={difficulty === 1 ? "active" : ""}>
            Medium
          </DifficultyBadge>

          <DifficultyBadge className={difficulty > 1 ? "active" : ""}>
            Hard
          </DifficultyBadge>
        </FoodDiffs>
      </FoodDiff>
    </FoodItem>
  );
}
export default function Recipes() {
  return (
    <FoodContainer>
      {recipes.map((recipe, index) => (
        <RecipeItem key={index} {...recipe} />
      ))}
    </FoodContainer>
  );
}
