import { MenuItem } from "../components/Menu";
import { Icons } from "../components/Icon/IconMap";
import { Category } from "../types/Category";
import { Task } from "../types/Task";
import { TaskStatus } from "./enums";

/**
 * Configuration for category-related menu items
 */
export const getCategoryMenuItems = (category: Category): MenuItem[] => [
  {
    menuId: "edit-category",
    label: "Edit",
    icon: Icons.edit,
    itemPayload: { categoryId: category._id },
  },
  {
    menuId: "delete-category",
    label: "Delete",
    icon: Icons.delete,
    variant: "danger",
    itemPayload: { categoryId: category._id },
  },
];

/**
 * Configuration for task viewer menu items. Completed tasks can't be edited.
 */
export const getTaskMenuItems = (task: Task): MenuItem[] => [
  ...(task.status !== TaskStatus.completed
    ? [
        {
          menuId: "edit-task",
          label: "Edit",
          icon: Icons.edit,
        },
      ]
    : []),
  {
    menuId: "delete-task",
    label: "Delete",
    icon: Icons.delete,
    variant: "danger" as const,
  },
];
