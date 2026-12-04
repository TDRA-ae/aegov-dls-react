import * as React from 'react';

// ==========================================
// Button
// ==========================================
export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'style' | 'size'> {
  children?: React.ReactNode;
  className?: string;
  style?: 'primary' | 'secondary';
  variant?: 'solid' | 'soft' | 'link' | 'outline-solid';
  size?: 'xs' | 'sm' | 'base' | 'lg';
  block?: boolean;
  isIcon?: boolean;
  asChild?: boolean;
  disabled?: boolean;
}
export const Button: React.ForwardRefExoticComponent<ButtonProps & React.RefAttributes<HTMLButtonElement>>;

// ==========================================
// Alert
// ==========================================
export interface AlertAction {
  text: string;
  href: string;
}
export interface AlertProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'style' | 'title'> {
  variant?: 'info' | 'warning' | 'success' | 'error';
  title?: string;
  children?: React.ReactNode;
  className?: string;
  size?: 'sm' | 'base' | 'lg';
  style?: 'soft' | 'solid';
  onDismiss?: () => void;
  action?: AlertAction;
  id?: string;
  showIcon?: boolean;
}
export const Alert: React.FC<AlertProps>;

// ==========================================
// Accordion
// ==========================================
export interface AccordionItemData {
  value: string;
  title: string;
  children: React.ReactNode;
  icon?: React.ElementType;
  iconRotateDeg?: number;
}
export interface AccordionProps {
  items: AccordionItemData[];
  multiple?: boolean;
  defaultValue?: string | string[];
  className?: string;
  collapsible?: boolean;
}
export const Accordion: React.FC<AccordionProps>;

// ==========================================
// Dropdown
// ==========================================
export interface DropdownItemData {
  label: string;
  value?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  shortcut?: string;
  onClick?: () => void;
  destructive?: boolean;
}
export interface DropdownGroupData {
  label?: string;
  items: DropdownItemData[];
}
export interface DropdownProps {
  trigger?: React.ReactNode;
  children?: React.ReactNode;
  groups?: DropdownGroupData[];
  className?: string;
  align?: 'start' | 'center' | 'end';
  side?: 'top' | 'right' | 'bottom' | 'left';
  onSelect?: (value: string) => void;
  header?: React.ReactNode;
  showDividers?: boolean;
  asChild?: boolean;
}
export const Dropdown: React.FC<DropdownProps>;

// ==========================================
// Banner
// ==========================================
export interface BannerAction {
  text?: string;
  href?: string;
  onClick?: React.MouseEventHandler;
  [key: string]: any;
}
export interface BannerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'action' | 'title'> {
  children?: React.ReactNode;
  position?: 'top' | 'bottom';
  variant?: 'default' | 'camel' | 'red' | 'dark' | 'primaryNotice' | 'secondaryNotice';
  className?: string;
  onDismiss?: () => void;
  action?: BannerAction | React.ReactNode;
  title?: string;
  isDismissible?: boolean;
  centered?: boolean;
}
export const Banner: React.FC<BannerProps>;

// ==========================================
// FileUpload
// ==========================================
export interface FileUploadProps {
  variant?: 'default' | 'simple' | 'card';
  onFilesSelected?: (files: File[]) => void;
  maxFiles?: number;
  disabled?: boolean;
  className?: string;
  acceptedFileTypes?: Record<string, string[]>;
  label?: string;
}
export const FileUpload: React.FC<FileUploadProps>;

// ==========================================
// Tabs
// ==========================================
export interface TabItem {
  value: string;
  label: string;
  content: React.ReactNode;
  icon?: React.ReactNode;
}
export interface TabsProps {
  variant?: 'default' | 'pills' | 'compact';
  items: TabItem[];
  defaultValue?: string;
}
export const Tabs: React.FC<TabsProps>;

// ==========================================
// Select
// ==========================================
export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}
export interface SelectProps {
  value?: string;
  onChange?: (value: string) => void;
  options?: SelectOption[];
  label?: string;
  error?: string;
  helperText?: string;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  size?: 'sm' | 'base' | 'lg';
  variant?: 'primary' | 'secondary';
  id?: string;
  className?: string;
}
export const Select: React.ForwardRefExoticComponent<SelectProps & React.RefAttributes<HTMLButtonElement>>;

// ==========================================
// Navigation
// ==========================================
export interface NavDropdownItem {
  label: string;
  href: string;
}
export interface NavDropdownGroup {
  title: string;
  items: NavDropdownItem[];
}
export interface NavItemProps {
  children?: React.ReactNode;
  icon?: React.ElementType | React.ReactNode;
  href?: string;
  isActive?: boolean;
  dropdown?: NavDropdownGroup[] | any;
  asChild?: boolean;
  type?: 'primary' | 'secondary';
  tooltipText?: string;
}
export interface MainMenuProps {
  children?: React.ReactNode;
  className?: string;
}
export interface SecondaryMenuProps {
  children?: React.ReactNode;
  className?: string;
}
export interface NavigationComponent extends React.ForwardRefExoticComponent<any> {
  MainMenu: React.FC<MainMenuProps>;
  SecondaryMenu: React.FC<SecondaryMenuProps>;
  NavItem: React.ForwardRefExoticComponent<NavItemProps & React.RefAttributes<any>>;
  useWindowSize: () => { width: number; height: number; isMobile: boolean };
}
export const Navigation: NavigationComponent;
export function useWindowSize(): { width: number; height: number; isMobile: boolean };

// ==========================================
// Radio
// ==========================================
export interface RadioItemProps extends Omit<React.HTMLAttributes<HTMLButtonElement>, 'size'> {
  id?: string;
  value: string;
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
  label?: React.ReactNode;
  description?: string;
  size?: 'sm' | 'base' | 'lg';
  variant?: 'primary' | 'secondary';
}
export interface RadioProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  label?: string;
  helperText?: string;
  error?: string;
  size?: 'sm' | 'base' | 'lg';
  variant?: 'primary' | 'secondary';
  orientation?: 'horizontal' | 'vertical';
  className?: string;
  children?: React.ReactNode;
}
export const Radio: React.ForwardRefExoticComponent<RadioProps & React.RefAttributes<HTMLDivElement>>;
export const RadioItem: React.ForwardRefExoticComponent<RadioItemProps & React.RefAttributes<HTMLButtonElement>>;

// ==========================================
// Avatar
// ==========================================
export interface AvatarProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'size'> {
  src?: string;
  alt?: string;
  size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl';
  variant?: 'square' | 'rounded-sm';
  status?: 'online' | 'offline' | 'none';
  className?: string;
}
export const Avatar: React.FC<AvatarProps>;

// ==========================================
// Blockquote
// ==========================================
export interface BlockquoteProps {
  children: string;
  cite?: string;
  author?: string;
  authorTitle?: string;
  style?: 'solid' | 'soft';
}
export const Blockquote: React.FC<BlockquoteProps>;

// ==========================================
// Breadcrumbs
// ==========================================
export interface BreadcrumbItemData {
  label: string;
  href?: string;
  icon?: React.ReactNode;
}
export interface BreadcrumbsProps {
  items: (BreadcrumbItemData | React.ReactElement)[];
  separator?: 'slash' | 'caret';
  showHomeIcon?: boolean;
  className?: string;
  linkComponent?: React.ElementType;
}
export const Breadcrumbs: React.FC<BreadcrumbsProps>;

// ==========================================
// Card
// ==========================================
export interface CardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'size'> {
  children?: React.ReactNode;
  className?: string;
  variant?: 'default' | 'news' | 'service' | 'creative';
  size?: 'sm' | 'base' | 'lg';
  bordered?: boolean;
  glow?: boolean;
  asChild?: boolean;
  noRadius?: boolean;
}
export interface CardLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children?: React.ReactNode;
  href?: string;
  className?: string;
  asChild?: boolean;
}
export interface CardStackProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  className?: string;
  direction?: 'horizontal' | 'vertical' | 'matrix';
  collapsed?: boolean;
  gap?: number;
  columns?: number;
}
export interface CardComponent extends React.ForwardRefExoticComponent<CardProps & React.RefAttributes<HTMLDivElement>> {
  Link: React.ForwardRefExoticComponent<CardLinkProps & React.RefAttributes<HTMLAnchorElement>>;
  Stack: React.ForwardRefExoticComponent<CardStackProps & React.RefAttributes<HTMLDivElement>>;
}
export const Card: CardComponent;

// ==========================================
// Checkbox
// ==========================================
export interface CheckboxProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'value' | 'size'> {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  value?: string;
  id?: string;
  label?: string;
  description?: string;
  size?: 'sm' | 'base' | 'lg';
  variant?: 'primary' | 'secondary';
  className?: string;
  asChild?: boolean;
}
export const Checkbox: React.ForwardRefExoticComponent<CheckboxProps & React.RefAttributes<HTMLButtonElement>>;

// ==========================================
// Hyperlink
// ==========================================
export interface HyperlinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href?: string;
  children?: React.ReactNode;
  variant?: 'default' | 'cta' | 'soft' | 'secondary' | 'secondary-soft';
  asChild?: boolean;
  external?: boolean;
  icon?: boolean;
  className?: string;
}
export const Hyperlink: React.ForwardRefExoticComponent<HyperlinkProps & React.RefAttributes<HTMLAnchorElement>>;

// ==========================================
// Input
// ==========================================
export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {
  type?: string;
  label?: string;
  error?: string;
  helperText?: string;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  className?: string;
  size?: 'sm' | 'base' | 'lg';
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  required?: boolean;
  id?: string;
}
export const Input: React.ForwardRefExoticComponent<InputProps & React.RefAttributes<HTMLInputElement>>;

// ==========================================
// Modal
// ==========================================
export interface ModalProps {
  children?: React.ReactNode;
  title?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'default' | 'danger';
  className?: string;
  trigger?: React.ReactNode;
}
export const Modal: React.FC<ModalProps>;
export const Close: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>>;

// ==========================================
// Pagination
// ==========================================
export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
  showFirstLast?: boolean;
}
export const Pagination: React.FC<PaginationProps>;

// ==========================================
// Popover
// ==========================================
export interface PopoverRootProps {
  children?: React.ReactNode;
  trigger?: 'click' | 'hover';
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}
export interface PopoverTriggerProps {
  children?: React.ReactNode;
  asChild?: boolean;
  onMouseEnter?: React.MouseEventHandler;
  onMouseLeave?: React.MouseEventHandler;
}
export interface PopoverContentProps {
  children?: React.ReactNode;
  className?: string;
  sideOffset?: number;
  align?: 'start' | 'center' | 'end';
  side?: 'top' | 'right' | 'bottom' | 'left';
  onMouseEnter?: React.MouseEventHandler;
  onMouseLeave?: React.MouseEventHandler;
}
export const PopoverRoot: React.ForwardRefExoticComponent<PopoverRootProps & React.RefAttributes<any>>;
export const PopoverTrigger: React.ForwardRefExoticComponent<PopoverTriggerProps & React.RefAttributes<any>>;
export const PopoverContent: React.ForwardRefExoticComponent<PopoverContentProps & React.RefAttributes<HTMLDivElement>>;

// ==========================================
// RangeSlider
// ==========================================
export interface RangeSliderProps {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onValueChange?: (value: number[]) => void;
  onValueCommit?: (value: number[]) => void;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  label?: string;
  helperText?: string;
  error?: string;
  size?: 'sm' | 'base' | 'lg';
  variant?: 'primary' | 'secondary';
  className?: string;
}
export const RangeSlider: React.ForwardRefExoticComponent<RangeSliderProps & React.RefAttributes<HTMLSpanElement>>;

// ==========================================
// Steps
// ==========================================
export interface StepItem {
  label: string;
  href?: string;
}
export interface StepsProps {
  steps: StepItem[];
  currentStep: number;
  size?: 'sm' | 'base' | 'lg';
  orientation?: 'horizontal' | 'vertical';
  showLabels?: boolean;
  disabled?: boolean;
}
export const Steps: React.FC<StepsProps>;

// ==========================================
// Textarea
// ==========================================
export interface TextareaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> {
  label?: string;
  error?: string;
  helperText?: string;
  className?: string;
  size?: 'sm' | 'base' | 'lg';
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  required?: boolean;
  id?: string;
  rows?: number;
}
export const Textarea: React.ForwardRefExoticComponent<TextareaProps & React.RefAttributes<HTMLTextAreaElement>>;

// ==========================================
// Toast
// ==========================================
export interface ToastProps {
  children?: React.ReactNode;
  duration?: number;
  showToast?: boolean;
}
export const Toast: React.FC<ToastProps>;

// ==========================================
// Toggle
// ==========================================
export interface ToggleProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  variant?: 'default' | 'success' | 'mode' | 'secondary';
  label?: string;
  className?: string;
  checkedIcon?: React.ReactNode;
  uncheckedIcon?: React.ReactNode;
}
export const Toggle: React.ForwardRefExoticComponent<ToggleProps & React.RefAttributes<HTMLButtonElement>>;

// ==========================================
// Tooltip
// ==========================================
export interface TooltipProps {
  children?: React.ReactNode;
  content?: React.ReactNode;
  className?: string;
  side?: 'top' | 'right' | 'bottom' | 'left';
  align?: 'start' | 'center' | 'end';
}
export const Tooltip: React.FC<TooltipProps>;
