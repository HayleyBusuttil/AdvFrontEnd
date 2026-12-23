import type { FilterCategory } from "../../store/projectsSlice";
import styles from "./ProjectFilters.module.css";

/*
 * ProjectFilters is a presentational component: it only displays the filter
 * buttons and reports clicks. It doesn't know about Redux. The Projects page
 * (the container) reads the active category from the store and passes it in,
 * and decides what happens when a button is clicked (onSelect).
 * This keeps the component simple to reuse, test and show in Storybook.
 */
interface ProjectFiltersProps {
  categories: FilterCategory[]; // the buttons to show, in order
  activeCategory: FilterCategory; // the selected button
  onSelect: (category: FilterCategory) => void; // called with the clicked category
}

function ProjectFilters({ categories, activeCategory, onSelect }: ProjectFiltersProps) {
  return (
    <div className={styles.filters} role="group" aria-label="Filter projects by category">
      {categories.map((category) => {
        const isActive = category === activeCategory;

        return (
          <button
            key={category}
            type="button"
            className={`${styles.filterButton} ${isActive ? styles.active : ""}`}
            onClick={() => onSelect(category)}
            aria-pressed={isActive} // tells screen readers which filter is on
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}

export default ProjectFilters;
