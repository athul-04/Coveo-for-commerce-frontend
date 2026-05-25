import type {
  CategoryFacetValue,
  CategoryFacet as HeadlessCategoryFacet,
} from '@coveo/headless';
import {type FunctionComponent, useEffect, useState} from 'react';
import {CategoryFacetSearch} from './category-facet-search';

interface CategoryFacetProps {
  controller: HeadlessCategoryFacet;
}

export const CategoryFacet: FunctionComponent<CategoryFacetProps> = ({
  controller,
}) => {
  const [state, setState] = useState(controller.state);

  useEffect(() => {
    const unsubscribe = controller.subscribe(() => {
      setState(controller.state);
    });

    return () => unsubscribe();
  }, [controller]);

  function getUniqueKeyForValue(value: CategoryFacetValue) {
    return value.path.join('>');
  }

  const selectedLeafPath =
    state.selectedValueAncestry[state.selectedValueAncestry.length - 1]?.path;

  function isSelected(value: CategoryFacetValue) {
    if (!selectedLeafPath) {
      return false;
    }
    return value.path.join('>') === selectedLeafPath.join('>');
  }

  function renderSearch() {
    return (
      <CategoryFacetSearch
        controller={controller.facetSearch}
        searchState={state.facetSearch}
      />
    );
  }

  function renderClearButton() {
    return (
      <button onClick={() => controller.deselectAll()}>
        All categories
      </button>
    );
  }

  function renderParents() {
    return (
      state.hasActiveValues && (
        <div>
          Filtering by: {renderClearButton()}
          {state.valuesAsTrees.map((parentValue, i) => {
            const isLeaf =
              i === state.valuesAsTrees.length - 1;

            return (
              <span key={getUniqueKeyForValue(parentValue)}>
                &rarr;
                {!isLeaf ? (
                  <button
                    onClick={() =>
                      controller.toggleSelect(parentValue)
                    }
                  >
                    {parentValue.value}
                  </button>
                ) : (
                  <span>{parentValue.value}</span>
                )}
              </span>
            );
          })}
        </div>
      )
    );
  }

  function renderActiveValues() {
    return (
      <ul>
        {state.selectedValueAncestry.map((value) => (
          <li key={getUniqueKeyForValue(value)}>
            <button
              onClick={() =>
                isSelected(value)
                  ? controller.deselectAll()
                  : controller.toggleSelect(value)
              }
            >
              {value.value} ({value.numberOfResults}{' '}
              {value.numberOfResults === 1 ? 'result' : 'results'})
            </button>
          </li>
        ))}
      </ul>
    );
  }

  function renderCanShowMoreLess() {
    return (
      <div>
        {state.canShowLessValues && (
          <button onClick={() => controller.showLessValues()}>
            Show less
          </button>
        )}
        {state.canShowMoreValues && (
          <button onClick={() => controller.showMoreValues()}>
            Show more
          </button>
        )}
      </div>
    );
  }

  if (!state.hasActiveValues && state.selectedValueAncestry.length === 0) {
    return <div>No facet values</div>;
  }

  return (
    <ul>
      <li>{renderSearch()}</li>
      <li>
        {renderParents()}
        {renderActiveValues()}
        {renderCanShowMoreLess()}
      </li>
    </ul>
  );
};