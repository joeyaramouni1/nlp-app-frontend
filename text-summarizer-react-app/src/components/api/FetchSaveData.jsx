import React, { useState } from "react";
import Swal from "sweetalert2";
import jwtDecode from "jwt-decode";
import { useNavigate } from "react-router-dom";
import Button from "../shared/Button";

function FetchSaveData({ textInput }) {
  const apiUrl = process.env.REACT_APP_API_URL;
  const [isLoading, setIsLoading] = useState(false);
  const token = localStorage.getItem("token");
  let userId;
  try {
    userId = jwtDecode(token).sub;
  } catch (error) {
    console.log(error);
  }
  const navigate = useNavigate();
  const [title, setTitle] = useState("");

  // Handle button click and send request to the server
  async function handleClick() {
    if (!userId) {
      return;
    }
    try {
      const { value: enteredTitle } = await Swal.fire({
        title: "Enter the title for your video",
        input: "text",
        inputValue: title,
        showCancelButton: true,
        inputValidator: (value) => {
          if (!value) {
            return "You need to enter a title!";
          }
        },
      });
      if (enteredTitle) {
        setTitle(enteredTitle);
        setIsLoading(true);

        const response = await fetch(apiUrl + `/users/${userId}/items/`, {
          method: "POST",
          body: JSON.stringify({
            title: enteredTitle,
            description: textInput,
          }),
          headers: {
            "Content-Type": "application/json",
            authorization: `${token}`,
          },
        });

        if (response.status === 200) {
          setIsLoading(false);
          Swal.fire({
            title: "Item added",
            text: "The item has been successfully added.",
            icon: "success",
            confirmButtonText: "OK",
          });
        } else if (response.status === 401) {
          navigate("/login");
        } else if (response.status === 400) {
          const data = await response.json();
          setIsLoading(false);
          Swal.fire({
            title: "Error",
            text: data.detail,
            icon: "error",
            confirmButtonText: "OK",
          });
        } else {
          throw new Error("An unknown error occurred");
        }
      }
    } catch (error) {
      setIsLoading(false);
      Swal.fire({
        title: "Error",
        text: error.message,
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  }

  return (
    <div>
      <div className="button-save">
        <Button onClick={handleClick} children="Save" isLoading={isLoading} />
      </div>
    </div>
  );
}

export default FetchSaveData;
