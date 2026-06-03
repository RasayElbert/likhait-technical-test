{/* FEATURE-001: Add Category Management Feature */}

{/* components/AddCategoryModal.tsx */}
import React, { useState } from "react";
import { Modal, Button, TextField } from "../vibes";
import { createCategory } from "../services/api";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onCategoryCreated: (newCategory: any) => void;
}

const AddCategoryModal: React.FC<Props> = ({ isOpen, onClose, onCategoryCreated }) => {
  const [name, setName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  };

  const buttonGroupStyle: React.CSSProperties = {
    display: "flex",
    gap: "0.5rem",
    marginTop: "0.5rem",
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const newCategory = await createCategory(name);
      onCategoryCreated(newCategory);
      setName("");
      onClose();
    } catch (error) {
      console.error("Error creating category:", error);
      alert("An error occurred while creating the category.");
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Category">
        <form onSubmit={handleSubmit} style={formStyle}>
            <TextField
                label="Category Name"
                type="text"
                placeholder="Enter category name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                fullWidth
            />
            <div style={buttonGroupStyle}>
                <Button type="submit" variant="primary" disabled={isSubmitting}>
                    {isSubmitting ? "Creating..." : "Create"}
                </Button>
                <Button variant="secondary" onClick={onClose} disabled={isSubmitting}>
                    Cancel
                </Button>
            </div>
        </form>
    </Modal>
  );
};

export default AddCategoryModal;
