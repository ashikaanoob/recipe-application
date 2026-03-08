import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

function RecipeList() {

  const [recipes, setRecipes] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {

    axios.get("https://dummyjson.com/recipes")
      .then((response) => {
        setRecipes(response.data.recipes);
      });

  }, []);

  return (
    <Container className="mt-4">

      <h2 className="text-center mb-4">Recipe List</h2>

      <Row>

        {recipes.map((recipe) => (

          <Col md={4} sm={6} xs={12} key={recipe.id} className="mb-4">

            <Card>

              <Card.Img
                variant="top"
                src={recipe.image}
                style={{ height: "200px", objectFit: "cover" }}
              />

              <Card.Body>

                <Card.Title>{recipe.name}</Card.Title>

                <Card.Text>
                  Cuisine: {recipe.cuisine}
                </Card.Text>

                <Button
                  variant="primary"
                  onClick={() => navigate(`/recipe/${recipe.id}`)}
                >
                  Show Details
                </Button>

              </Card.Body>

            </Card>

          </Col>

        ))}

      </Row>

    </Container>
  );
}

export default RecipeList;
