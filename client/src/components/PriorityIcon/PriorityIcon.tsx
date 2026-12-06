import { Icon } from "../Icon";
import { Icons } from "../Icon/IconMap";
import { Priority } from "../../utils/enums";

type PriorityIconProps = {
  priority: Priority;
  className?: string;
};

const priorityIconConfig: Record<Priority, { icon: Icons; colorClass: string }> = {
  [Priority.high]: { icon: Icons.chevronUp, colorClass: "text-red-500 dark:text-red-400" },
  [Priority.medium]: { icon: Icons.doubleTilde, colorClass: "text-yellow-500 dark:text-yellow-400" },
  [Priority.low]: { icon: Icons.chevronDown, colorClass: "text-green-500 dark:text-green-400" },
};

const PriorityIcon = ({ priority, className = "" }: PriorityIconProps) => {
  const config = priorityIconConfig[priority];
  if (!config) return null;

  return <Icon name={config.icon} className={`${config.colorClass} ${className}`} />;
};

export default PriorityIcon;
