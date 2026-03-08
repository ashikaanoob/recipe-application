import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";

function RecipeDetails() {

  const [recipe, setRecipe] = useState({});
  const { id } = useParams();

  useEffect(() => {

    axios.get(`https://dummyjson.com/recipes/${id}`)
      .then((response) => {
        setRecipe(response.data);
      });

  }, [id]);

  return (
    <Container className="mt-4 d-flex justify-content-center">

      <Card style={{ width: "30rem" }}>

        <Card.Img variant="top" src={recipe.image} />

        <Card.Body>

          <Card.Title>{recipe.name}</Card.Title>

          <Card.Text>
            <strong>Cuisine:</strong> {recipe.cuisine}
          </Card.Text>

          <Card.Text>
            <strong>Prep Time:</strong> {recipe.prepTimeMinutes} minutes
          </Card.Text>

          <Card.Text>
            <strong>Cook Time:</strong> {recipe.cookTimeMinutes} minutes
          </Card.Text>

          <Card.Text>
            <strong>Ingredients:</strong>
          </Card.Text>

          <ul>
            {recipe.ingredients &&
              recipe.ingredients.map((item, index) => (
                <li key={index}>{item}</li>
              ))
            }
          </ul>

          <Card.Text>
            <strong>Instructions:</strong>
          </Card.Text>

          <Card.Text>
            {recipe.instructions}
          </Card.Text>

        </Card.Body>

      </Card>

    </Container>
  );
}

export default RecipeDetails;
