/**
 * Form component for adding/editing expenses
 */

import React, {useState, useEffect} from "react";
import { ExpenseFormData } from "../types";
import { EXPENSE_CATEGORIES } from "../constants/categories";
import { TextField, SelectBox, Button } from "../vibes";
import { useExpenseForm } from "../hooks/useExpenseForm";
import AddCategoryModal from "./AddCategoryModal";

//Feature 001: Implement Expense Form Component
// Fetch categories from API and merge with predefined categories
import { fetchCategories } from "../services/api";


export function ExpenseForm({
  initialData,
  onSubmit,
  onCancel,
  submitLabel = "Add Expense",
}: ExpenseFormProps) {


//Feature 001: Implement Expense Form Component
// Fetch categories from API and merge with predefined categories
const [categories, setCategories] = useState<{ id: number; name: string }[]>([]);
const [isCategoryModalOpen, setCategoryModalOpen] = useState(false);


useEffect(() => {
  fetchCategories()
    .then(setCategories)
    .catch(err => console.error("Failed to fetch categories:", err));
}, []);

const mergedCategories = [
  ...EXPENSE_CATEGORIES.map(name => ({ value: name, label: name })),
  ...categories.map(c => ({ value: c.name, label: c.name })),
];


interface ExpenseFormProps {
  initialData?: Partial<ExpenseFormData>;
  onSubmit: (data: ExpenseFormData) => Promise<void>;
  onCancel?: () => void;
  submitLabel?: string;
}


  const { formData, errors, isSubmitting, handleChange, handleSubmit } =
    useExpenseForm({
      initialData,
      onSubmit,
    });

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

  const categoryOptions = EXPENSE_CATEGORIES.map((category) => ({
    value: category,
    label: category,
  }));

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <TextField
        label="Amount"
        type="number"
        step="0.01"
        placeholder="0.00"
        value={formData.amount}
        onChange={(e) => handleChange("amount", e.target.value)}
        error={errors.amount}
        fullWidth
        required
      />

      <TextField
        label="Description"
        type="text"
        placeholder="Enter description"
        value={formData.description}
        onChange={(e) => handleChange("description", e.target.value)}
        error={errors.description}
        fullWidth
        required
      />
      

      {/*Feature 001: Implement Expense Form Component*/}
      {/* Add button to open category modal and display categories in select box */}
        <label>Category</label>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px"  }}>
      
      <SelectBox
        options={mergedCategories}
        value={formData.category}
        onChange={(e) => handleChange("category", e.target.value)}
        error={errors.category}
        fullWidth
        required
      />
      
        <Button
          type="button"
          variant="primary"
          size="small"
          onClick={() => setCategoryModalOpen(true)}
        >
          Add New Category
        </Button>
        </div>
      <TextField
        label="Date"
        type="date"
        value={formData.date}
        onChange={(e) => handleChange("date", e.target.value)}
        error={errors.date}
        fullWidth
        required
      />

      <div style={buttonGroupStyle}>
        <Button
          type="submit"
          variant="primary"
          disabled={isSubmitting}
          fullWidth
        >
          {isSubmitting ? "Submitting..." : submitLabel}
        </Button>
        {onCancel && (
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
        )}
      </div>

      {/*Feature 001: Implement Expense Form Component*/}
      <AddCategoryModal
  isOpen={isCategoryModalOpen}
  onClose={() => setCategoryModalOpen(false)}
  onCategoryCreated={(newCategory) => {
    setCategories((prev) => [...prev, newCategory]);
  }}
/>

    </form>
  );
}
