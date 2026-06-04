class Category < ApplicationRecord
  has_many :expenses, dependent: :destroy
  #Feature - 001 Validation to ensure that each category has a unique name and is present
  validates :name, presence: true, uniqueness: true
end
