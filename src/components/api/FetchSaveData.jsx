import React, { useState } from "react";
import Swal from "sweetalert2";
import ReactGA from "react-ga4";
import SaveIcon from "../../images/save_text.png";
import { ToastContainer, toast } from "react-toastify";

function FetchSaveData({ textInput }) {
  const apiUrl = process.env.REACT_APP_API_URL;

  const [title, setTitle] = useState("");

  // Handle button click and send request to the server
  async function handleClick() {
    ReactGA.event({
      category: "User",
      action: "Clicked save button",
      label: "Button Label",
    });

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

        const response = await fetch(apiUrl + `/users/items/`, {
          method: "POST",
          body: JSON.stringify({
            title: enteredTitle,
            description: textInput,
          }),
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
        });

        if (response.status === 200) {
          Swal.fire({
            title: "Item added",
            text: "The item has been successfully added.",
            icon: "success",
            confirmButtonText: "OK",
          });
        } else if (response.status === 401) {
          localStorage.setItem("isLoggedIn", false);
          toast.error("Please log in first to save your document.", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          });
          setTimeout(() => {
            window.location.href = "/login#top";
          }, 5000);
        } else if (response.status === 400) {
          const data = await response.json();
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
        <img onClick={handleClick} src={SaveIcon} alt="Save" />
      </div>
      <ToastContainer position="top-right" />
    </div>
  );
}

export default FetchSaveData;
