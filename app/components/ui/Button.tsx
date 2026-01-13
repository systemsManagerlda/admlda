// app/components/ui/Button.tsx
import { ReactNode } from 'react';
import { Loader2 } from 'lucide-react';

interface IconWrapperProps {
  children: ReactNode;
  position: "left" | "right";
}

const IconWrapper = ({ children, position }: IconWrapperProps) => {
  return (
    <span className={position === "left" ? "mr-2" : "ml-2"}>
      {children}
    </span>
  );
};

interface ButtonProps {
  children: ReactNode;
  variant?: 
    | 'primary' 
    | 'secondary' 
    | 'outline' 
    | 'ghost' 
    | 'danger' 
    | 'success'
    | 'gradient-blue'
    | 'gradient-green';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  href?: string;
  target?: '_blank' | '_self' | '_parent' | '_top';
  rel?: string;
}

export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'md',
  onClick, 
  className = '',
  type = 'button',
  disabled = false,
  loading = false,
  fullWidth = false,
  icon,
  iconPosition = 'left',
  href,
  target = '_self',
  rel,
}: ButtonProps) {
  
  // Base styles
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  // Size variants
  const sizeStyles = {
    xs: 'px-3 py-1.5 text-xs',
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
    xl: 'px-10 py-5 text-xl'
  };
  
  // Color variants
  const variantStyles = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 shadow-md hover:shadow-lg active:scale-95',
    secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-400 shadow-sm hover:shadow',
    outline: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50 focus:ring-blue-500 hover:border-blue-700',
    ghost: 'bg-transparent text-gray-700 hover:bg-gray-100 focus:ring-gray-300 hover:text-gray-900',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 shadow-md hover:shadow-lg',
    success: 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500 shadow-md hover:shadow-lg',
    'gradient-blue': 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 focus:ring-blue-500 shadow-lg hover:shadow-xl hover:-translate-y-0.5',
    'gradient-green': 'bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-700 hover:to-green-800 focus:ring-green-500 shadow-lg hover:shadow-xl hover:-translate-y-0.5'
  };
  
  // Full width
  const widthStyle = fullWidth ? 'w-full' : '';
  
  // Disabled state
  const disabledStyle = disabled ? 'opacity-50 cursor-not-allowed hover:transform-none' : '';
  
  // Loading state
  const loadingStyle = loading ? 'relative text-transparent' : '';
  
  // Combined classes
  const buttonClasses = `
    ${baseStyles}
    ${sizeStyles[size]}
    ${variantStyles[variant]}
    ${widthStyle}
    ${disabledStyle}
    ${loadingStyle}
    ${className}
  `.trim().replace(/\s+/g, ' ');
  // Content with icon
  const content = (
    <>
      {icon && iconPosition === 'left' && <IconWrapper position="left">{icon}</IconWrapper>}
      {children}
      {icon && iconPosition === 'right' && <IconWrapper position="right">{icon}</IconWrapper>}
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <Loader2 className="w-5 h-5 animate-spin" />
        </div>
      )}
    </>
  );
  
  // If href is provided, render as anchor tag
  if (href && !disabled && !loading) {
    return (
      <a
        href={href}
        target={target}
        rel={rel || (target === '_blank' ? 'noopener noreferrer' : undefined)}
        className={buttonClasses}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }
  
  // Otherwise render as button
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={buttonClasses}
    >
      {content}
    </button>
  );
}

// Button Group Component
interface ButtonGroupProps {
  children: ReactNode;
  className?: string;
  vertical?: boolean;
  attached?: boolean;
}

export function ButtonGroup({ 
  children, 
  className = '',
  vertical = false,
  attached = false 
}: ButtonGroupProps) {
  const direction = vertical ? 'flex-col' : 'flex-row';
  const gap = attached ? 'gap-0' : 'gap-2';
  
  return (
    <div className={`flex ${direction} ${gap} ${className}`}>
      {children}
    </div>
  );
}

// Preset Button Components for common use cases
export function PrimaryButton(props: Omit<ButtonProps, 'variant'>) {
  return <Button variant="primary" {...props} />;
}

export function GradientButton(props: Omit<ButtonProps, 'variant'>) {
  return <Button variant="gradient-blue" {...props} />;
}

export function OutlineButton(props: Omit<ButtonProps, 'variant'>) {
  return <Button variant="outline" {...props} />;
}

export function DangerButton(props: Omit<ButtonProps, 'variant'>) {
  return <Button variant="danger" {...props} />;
}

export function SuccessButton(props: Omit<ButtonProps, 'variant'>) {
  return <Button variant="success" {...props} />;
}

// Specialized Button for CTA
interface CTAButtonProps extends Omit<ButtonProps, 'variant' | 'size'> {
  label: string;
  sublabel?: string;
}

export function CTAButton({ label, sublabel, ...props }: CTAButtonProps) {
  return (
    <div className="flex flex-col items-center">
      <Button variant="gradient-blue" size="lg" {...props}>
        {label}
      </Button>
      {sublabel && (
        <p className="mt-2 text-sm text-gray-600">
          {sublabel}
        </p>
      )}
    </div>
  );
}

// WhatsApp Button
interface WhatsAppButtonProps extends Omit<ButtonProps, 'variant' | 'icon'> {
  phoneNumber: string;
  message?: string;
}

export function WhatsAppButton({ 
  phoneNumber, 
  message = "Olá! Gostaria de mais informações.",
  children = "Conversar no WhatsApp",
  ...props 
}: WhatsAppButtonProps) {
  const formattedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${formattedMessage}`;
  
  return (
    <Button
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      variant="success"
      icon={
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.76.982.998-3.675-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.9 6.994c-.004 5.45-4.438 9.88-9.888 9.88m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.333.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.333 11.893-11.893 0-3.18-1.24-6.162-3.491-8.411"/>
        </svg>
      }
      {...props}
    >
      {children}
    </Button>
  );
}

// Email Button
interface EmailButtonProps extends Omit<ButtonProps, 'variant' | 'icon'> {
  email: string;
  subject?: string;
  body?: string;
}

export function EmailButton({ 
  email, 
  subject = "Contato via Site",
  body = "Olá, gostaria de mais informações sobre seus serviços.",
  children = "Enviar Email",
  ...props 
}: EmailButtonProps) {
  const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  
  return (
    <Button
      href={mailtoUrl}
      variant="primary"
      icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}
      {...props}
    >
      {children}
    </Button>
  );
}

// Phone Button
interface PhoneButtonProps extends Omit<ButtonProps, 'variant' | 'icon'> {
  phoneNumber: string;
}

export function PhoneButton({ 
  phoneNumber, 
  children = "Ligar Agora",
  ...props 
}: PhoneButtonProps) {
  return (
    <Button
      href={`tel:${phoneNumber}`}
      variant="gradient-green"
      icon={
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      }
      {...props}
    >
      {children}
    </Button>
  );
}