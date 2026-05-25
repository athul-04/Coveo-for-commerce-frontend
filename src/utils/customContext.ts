import { SearchEngine, buildContext } from "@coveo/headless";

export function bindCustomContext(engine: SearchEngine) {
  const context = buildContext(engine);

  // context.add("country", "AE");
  context.add("objecttype1", "context_2"); // default value

  return context;
}