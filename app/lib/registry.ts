import root from "../../registry.json" with { type: "json" };
import { files } from "./files";
import { url } from "./utils";

export type Registry = {
  name: string;
  homepage?: string;
  include?: string[];
  items?: RegistryItem[];
};

export type RegistryItem = {
  name: string;
  type: string;
  title: string;
  description?: string;
  author?: string;
  categories?: string[];
  cssVars?: {
    theme?: Record<string, string>;
    light?: Record<string, string>;
    dark?: Record<string, string>;
  };
  dependencies?: string[];
  registryDependencies?: string[];
  files?: {
    type: string;
    path: string;
    target: string;
  }[];
  meta?: {
    hidden?: boolean;
    license?: string;
    extends?: string[];
    order?: number;
  };
};

const registry = new Map<string, RegistryItem>();

const registryFiles = new Map<
  string,
  { path: string; content: string; target: string }[]
>();

const definitions = await Promise.all(
  Object.entries(
    import.meta.glob<{ default: Registry }>("/registry/**/**/registry.json"),
  ).map(async ([path, m]) => {
    const data = (await m()).default;
    return {
      path,
      data,
    };
  }),
);

for (const include of (root as Registry).include ?? []) {
  const resolved = definitions.find((r) => r.path === `/${include}`);

  if (!resolved) {
    console.warn(`Failed to include "${include}" from registry root`);
    continue;
  }

  const basePath = resolved.path.replace("registry.json", "");

  for (const item of resolved.data.items ?? []) {
    registry.set(item.name, item);
    if (item.files) {
      registryFiles.set(
        item.name,
        item.files.map((f) => ({
          path: `${basePath}${f.path}`,
          content: files.get(`${basePath}${f.path}`) ?? "",
          target: f.target,
        })),
      );
    }
  }
}

for (const item of (root as Registry).items ?? []) {
  registry.set(item.name, item);
}

/**
 * Returns a list of registry items filtered by a given criteria. Currently only categories is supported.
 *
 *
 * @param categories The categories to filter by. Items must match ALL of the categories provided.
 * @returns The list of items
 */
function filter({
  categories,
}: {
  categories?: string | string[];
}): RegistryItem[] {
  const categoriesArr =
    typeof categories === "string" ? [categories] : categories;

  return Array.from(registry.values())
    .filter((val) => {
      if (
        categoriesArr &&
        categoriesArr.length > 0 &&
        categoriesArr.some((cat) => !val.categories?.includes(cat))
      ) {
        return false;
      }

      return true;
    })
    .sort((aObj, bObj) => {
      const a = aObj.meta?.order;
      const b = bObj.meta?.order;

      if (a && b) {
        if (a - b !== 0) return a - b;
        return aObj.name.localeCompare(bObj.name);
      }

      if (a) {
        return -1;
      }

      if (b) {
        return 1;
      }

      return aObj.name.localeCompare(bObj.name);
    });
}

/**
 * Transforms a route id into a valid registry item name
 *
 * _Add additional resolution logic here if you're handling different groups._
 *
 * @param routeId The route id
 * @returns The item name on the registry
 */
function fromRouteId(routeId: string) {
  const baseName = routeId.split("/").reverse()[0];

  return registry.get(baseName) ?? null;
}

/**
 * Transforms a registry item name into a valid route id.
 *
 * _Add additional resolution logic here if you're handling different groups._
 *
 * @param itemName The item name on the registry
 * @returns The route id
 */
function toRouteId(itemName: string) {
  return url(`components/${itemName}`);
}

const lists = {
  components: filter({
    categories: ["components"],
  }),
};

export {
  filter,
  fromRouteId,
  lists,
  registry,
  registryFiles as files,
  toRouteId,
};
