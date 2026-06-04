class Api::CategoriesController < ApplicationController
  def index
    categories = Category.order(:name)
    render json: categories
  end

  ## FEATURE-001: Add Category Management Feature
  # Implementing New Category Creation Endpoint
  def create
    #New Category Creation Endpoint
    category = Category.new(category_params)

    #Attempt to save the category and handle validation errors
    if category.save
      #On Success: Return the created category with a 201 status code
      render json: category, status: :created
    else
      #On Failure: Return validation errors with a 422 status code
      render json: { errors: category.errors.full_messages }, status: :unprocessable_entity
    end
  end

  #Ensure only :name is permitted for category creation
  private
  def category_params
    params.require(:category).permit(:name)
  end

end
