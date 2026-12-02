"use client";

import * as React from "react";
import type { SVGAttributes } from "react";

import { cn } from "@/lib/utils";

type IconProps = SVGAttributes<SVGSVGElement>;

export function TailAdminLogo({ className, ...props }: IconProps) {
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const f0 = `ta-f0-${uid}`;
  const f1 = `ta-f1-${uid}`;
  const f2 = `ta-f2-${uid}`;

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("size-full rounded-lg", className)}
      {...props}
    >
      <path fill="#465FFF" d="M0 0H48V48H0z" />
      <g filter={`url(#${f0})`}>
        <path
          d="M12.635 12.635a2.526 2.526 0 115.052 0v22.737a2.526 2.526 0 11-5.052 0V12.635z"
          fill="#fff"
        />
      </g>
      <g opacity={0.9} filter={`url(#${f1})`}>
        <path
          d="M22.105 22.734a2.526 2.526 0 115.053 0v12.632a2.526 2.526 0 11-5.053 0V22.734z"
          fill="#fff"
        />
      </g>
      <g opacity={0.7} filter={`url(#${f2})`}>
        <path
          d="M31.578 16.42a2.526 2.526 0 015.053 0v18.948a2.526 2.526 0 01-5.053 0V16.421z"
          fill="#fff"
        />
      </g>
      <defs>
        <filter
          id={f0}
          x={11.657}
          y={9.61951}
          width={7.00817}
          height={29.7451}
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity={0} result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy={0.488889} />
          <feGaussianBlur stdDeviation={0.488889} />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.12 0" />
          <feBlend in2="BackgroundImageFix" result="effect1" />
          <feBlend in="SourceGraphic" in2="effect1" result="shape" />
        </filter>
        <filter
          id={f1}
          x={21.1277}
          y={19.7191}
          width={7.00817}
          height={19.6398}
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity={0} result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy={0.488889} />
          <feGaussianBlur stdDeviation={0.488889} />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.12 0" />
          <feBlend in2="BackgroundImageFix" result="effect1" />
          <feBlend in="SourceGraphic" in2="effect1" result="shape" />
        </filter>
        <filter
          id={f2}
          x={30.6003}
          y={13.4056}
          width={7.00829}
          height={25.9556}
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity={0} result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy={0.488889} />
          <feGaussianBlur stdDeviation={0.488889} />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.12 0" />
          <feBlend in2="BackgroundImageFix" result="effect1" />
          <feBlend in="SourceGraphic" in2="effect1" result="shape" />
        </filter>
      </defs>
    </svg>
  );
}

export function GrayGridsLogo({ className, ...props }: IconProps) {
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const clip = `gg-clip-${uid}`;
  const p0 = `gg-p0-${uid}`;
  const p1 = `gg-p1-${uid}`;

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("size-full rounded-lg", className)}
      {...props}
    >
      <g clipPath={`url(#${clip})`}>
        <path fill="#3758F9" d="M0 0H48V48H0z" />
        <path
          d="M53.238 24C53.238 7.854 40.148-5.236 24-5.236S-5.238 7.853-5.238 24c0 16.147 13.09 29.238 29.238 29.238S53.238 40.149 53.238 24z"
          fill={`url(#${p0})`}
        />
        <path
          d="M53.238 24C53.238 7.854 40.148-5.236 24-5.236S-5.238 7.853-5.238 24c0 16.147 13.09 29.238 29.238 29.238S53.238 40.149 53.238 24z"
          fill={`url(#${p1})`}
          fillOpacity={0.56}
        />
        <path
          d="M24.391 8.797c3.852 0 7.489 1.423 10.303 4.018a.373.373 0 01.008.538l-5.957 5.957a.399.399 0 01-.534.018 5.994 5.994 0 00-3.817-1.359 6.04 6.04 0 00-6.04 6.032H9.18c0-8.384 6.825-15.204 15.211-15.204z"
          fill="#fff"
        />
        <path
          d="M18.355 24c0 3.122 2.385 5.698 5.43 6.004a.4.4 0 01.364.39v8.424a.374.374 0 01-.387.375C15.664 38.862 9.18 32.173 9.18 24h9.175z"
          fill="#fff"
        />
        <path
          opacity={0.56}
          d="M33.428 25.207h-3.587a.38.38 0 00-.38.38v3.585c0 .21.17.38.38.38h3.587c.21 0 .38-.17.38-.38v-3.585a.38.38 0 00-.38-.38z"
          fill="#fff"
        />
        <path
          opacity={0.4}
          d="M38.256 25.207H34.67a.38.38 0 00-.38.38v3.585c0 .21.17.38.38.38h3.587c.21 0 .38-.17.38-.38v-3.585a.38.38 0 00-.38-.38z"
          fill="#fff"
        />
        <path
          opacity={0.72}
          d="M33.428 30.035h-3.587a.38.38 0 00-.38.38V34c0 .21.17.38.38.38h3.587c.21 0 .38-.17.38-.38v-3.585a.38.38 0 00-.38-.38z"
          fill="#fff"
        />
        <path
          opacity={0.88}
          d="M28.6 30.035h-3.587a.38.38 0 00-.38.38V34c0 .21.17.38.38.38H28.6c.21 0 .38-.17.38-.38v-3.585a.38.38 0 00-.38-.38z"
          fill="#fff"
        />
        <path
          opacity={0.56}
          d="M38.254 30.035h-3.587a.38.38 0 00-.38.38V34c0 .21.17.38.38.38h3.587c.21 0 .38-.17.38-.38v-3.585a.38.38 0 00-.38-.38z"
          fill="#fff"
        />
        <path
          opacity={0.88}
          d="M33.428 34.857h-3.587a.38.38 0 00-.38.38v3.585c0 .21.17.38.38.38h3.587c.21 0 .38-.17.38-.38v-3.585a.38.38 0 00-.38-.38z"
          fill="#fff"
        />
        <path
          opacity={0.96}
          d="M28.6 34.857h-3.587a.38.38 0 00-.38.38v3.585c0 .21.17.38.38.38H28.6c.21 0 .38-.17.38-.38v-3.585a.38.38 0 00-.38-.38z"
          fill="#fff"
        />
        <path
          opacity={0.72}
          d="M38.254 34.857h-3.587a.38.38 0 00-.38.38v3.585c0 .21.17.38.38.38h3.587c.21 0 .38-.17.38-.38v-3.585a.38.38 0 00-.38-.38z"
          fill="#fff"
        />
      </g>
      <defs>
        <linearGradient
          id={p0}
          x1={23.9998}
          y1={-5.2373}
          x2={23.9998}
          y2={53.2388}
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#3558EA" />
          <stop offset={1} stopColor="#00F" />
        </linearGradient>
        <linearGradient
          id={p1}
          x1={31.7792}
          y1={3.25704}
          x2={6.02309}
          y2={79.9995}
          gradientUnits="userSpaceOnUse"
        >
          <stop offset={0.215628} stopColor="#1E1983" stopOpacity={0} />
          <stop offset={0.447191} stopColor="#1E1983" stopOpacity={0.19} />
          <stop offset={0.619792} stopColor="#1E1983" />
        </linearGradient>
        <clipPath id={clip}>
          <path fill="#fff" d="M0 0H48V48H0z" />
        </clipPath>
      </defs>
    </svg>
  );
}

export function LineIconsLogo({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("size-full rounded-lg", className)}
      {...props}
    >
      <path fill="#725CFF" d="M0 0H48V48H0z" />
      <path
        d="M17.244 17.335c-.34-.34-.844-.49-1.32-.367a1.378 1.378 0 00-1.006.938l-5.85 18.215a1.391 1.391 0 001.755 1.755l18.228-5.85c.463-.15.816-.53.939-1.006a1.387 1.387 0 00-.368-1.32L17.244 17.335zm-4.68 17.058l4.312-13.453 9.142 9.14-13.454 4.313zM24.753 20.354a1.406 1.406 0 001.387 1.224c.61 0 1.232-.138 1.837-.217 1.754-.231 3.087-1.741 3.074-3.51v-.435a.743.743 0 01.735-.735h2.312a1.4 1.4 0 001.401-1.4 1.4 1.4 0 00-1.401-1.402h-2.313c-.938 0-1.822.367-2.489 1.034a3.53 3.53 0 00-1.034 2.503v.435c0 .368-.272.68-.64.721l-1.659.218a1.405 1.405 0 00-1.21 1.564zM38.45 22.314c-3.537-2.707-7.359-.313-8.896 1.333-.53.557-.49 1.442.068 1.972a1.396 1.396 0 001.972-.054c.11-.123 2.762-2.87 5.156-1.034a1.39 1.39 0 001.959-.258 1.39 1.39 0 00-.259-1.96zM23.133 17.417c1.565-1.198 3.143-4 1.089-6.788a1.396 1.396 0 00-1.96-.3 1.396 1.396 0 00-.299 1.96c1.075 1.455-.15 2.611-.544 2.924a1.404 1.404 0 00-.258 1.959c.479.622 1.358.697 1.972.245z"
        fill="#fff"
      />
    </svg>
  );
}

export function NextJsTemplatesLogo({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("size-full rounded-lg", className)}
      {...props}
    >
      <path fill="#13161F" d="M0 0H48V48H0z" />
      <path
        d="M39 23.982c0 2.062-.409 4.03-1.152 5.796-2.266 5.424-7.597 9.213-13.839 9.213C15.725 38.991 9 32.285 9 24.001 9 15.715 15.725 9.01 24.01 9.01c4.81 0 9.101 2.266 11.85 5.795H23.73l2.118 3.177h2.712v9.845l-3.027-4.588-5.592-8.434h-3.195v18.19h3.177v-12.84l8.637 13.04h3.158V17.983h6.037a15.01 15.01 0 011.245 6z"
        fill="#fff"
      />
    </svg>
  );
}

export function StaticRunLogo({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("size-full rounded-lg", className)}
      {...props}
    >
      <path fill="#9FE870" d="M0 0H48V48H0z" />
      <path
        d="M17.885 10.992a4.592 4.592 0 00-4.032 2.394L9 22.287h8.472c.434 0 .852-.162 1.172-.456l9.61-8.806-3.849 8.02a.867.867 0 00.782 1.242h6.34a5.648 5.648 0 000-11.295H17.885zM30.115 37.009a4.592 4.592 0 004.032-2.395l4.853-8.9h-8.472c-.434 0-.852.162-1.172.455l-9.61 8.807 3.849-8.02a.867.867 0 00-.782-1.242h-6.34a5.647 5.647 0 000 11.295h13.642z"
        fill="#fff"
      />
    </svg>
  );
}

export function TailgridsLogo({ className, ...props }: IconProps) {
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const clip = `tg-clip-${uid}`;

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("size-full rounded-lg", className)}
      {...props}
    >
      <path fill="#3758F9" d="M0 0H48V48H0z" />
      <g clipPath={`url(#${clip})`} fill="#fff">
        <path
          opacity={0.72}
          d="M39.009 22.765a.611.611 0 00-.603-.552H23.397a2.344 2.344 0 00-1.987 1.2 2.094 2.094 0 000 2.088.649.649 0 00.542.348h16.49a.615.615 0 00.603-.552v-1.2c0-.336 0-.876-.036-1.332z"
        />
        <path d="M38.998 22.765a.598.598 0 00-.59-.552h-2.41a.604.604 0 00-.569.416.562.562 0 00-.021.244v1.2a11.365 11.365 0 01-1.416 5.476 11.418 11.418 0 01-3.884 4.124c-.169.108-.325.24-.506.336-.884.501-1.832.88-2.819 1.128l1.578 2.796a.6.6 0 00.53.3c.064.011.13.011.193 0l.385-.156.35-.144a15.066 15.066 0 007.205-6.318 14.993 14.993 0 002.034-7.65c0-.444-.024-.792-.06-1.2z" />
        <path d="M30.47 34.154a.65.65 0 00-.361-.288h-.169a.688.688 0 00-.3.072 11.357 11.357 0 01-5.638 1.476 11.49 11.49 0 01-8.085-3.346 11.402 11.402 0 01-3.359-8.054 11.402 11.402 0 013.36-8.054 11.49 11.49 0 018.084-3.346c1.975.001 3.917.51 5.637 1.476.09.057.195.086.301.084h.133a.615.615 0 00.397-.288l1.205-2.088a.61.61 0 00-.217-.828 15.11 15.11 0 00-18.072 2.456 14.995 14.995 0 00-4.417 10.6 14.995 14.995 0 004.417 10.6 15.111 15.111 0 0018.072 2.456.59.59 0 00.217-.816l-1.205-2.112z" />
        <path
          opacity={0.56}
          d="M25.723 25.8h-3.806a.677.677 0 01-.53-.323l6.998 12.348a.6.6 0 00.53.3.617.617 0 00.205 0 14.746 14.746 0 002.3-1.056.59.59 0 00.218-.816L25.723 25.8z"
        />
      </g>
      <defs>
        <clipPath id={clip}>
          <path
            fill="#fff"
            transform="translate(8.943 9)"
            d="M0 0H30.1144V30H0z"
          />
        </clipPath>
      </defs>
    </svg>
  );
}

export function UideckLogo({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("size-full rounded-lg", className)}
      {...props}
    >
      <path fill="#625DF5" d="M0 0H48V48H0z" />
      <path
        d="M36.811 20.051v9.43a5.57 5.57 0 01-2.604 4.714l-7.582 4.767a.244.244 0 01-.373-.203v-3.337c0-.548.272-1.058.728-1.363l4.835-3.226a2.43 2.43 0 001.082-2.017v-6.5c0-.519.276-1 .727-1.261l2.46-1.416a.486.486 0 01.727.422v-.01z"
        fill="#fff"
      />
      <path
        d="M36.227 17.229l-10.71 6.184a2.418 2.418 0 00-1.212 2.1v13.028a.24.24 0 01-.364.209l-9.924-5.772a5.68 5.68 0 01-2.827-4.914v-7.886a6.649 6.649 0 013.327-5.763l9.031-5.219a1.446 1.446 0 011.455 0l2.26 1.305a.728.728 0 010 1.261l-10.782 6.223a2.418 2.418 0 00-1.212 2.1v7.5c0 .867.46 1.668 1.212 2.1l3.575 2.06c.078.044.17-.009.17-.096v-7.45c0-1.514.805-2.906 2.114-3.662l10.36-5.98a1.45 1.45 0 011.548.057l2.023 1.383c.441.3.417.96-.049 1.232h.005z"
        fill="#fff"
      />
    </svg>
  );
}

export function SaasBoldLogo({ className, ...props }: IconProps) {
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const grad = `sb-rad-${uid}`;

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("size-full", className)}
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M24 41c9.392 0 17-7.608 17-17 0-9.393-7.608-17-17-17-9.393 0-17 7.607-17 17 0 .372.012.741.035 1.108.15 2.36 1.762 4.49 4.103 4.834 4.455.652 8.355-2.06 10.295-4.148l-7.234 8.21 7.88-7.411c-2.028 2.007-4.618 6.01-3.802 10.453.421 2.296 2.558 3.824 4.89 3.934.279.013.56.02.841.02H24zm-1.93-14.416l.425-.4c-.136.12-.28.255-.425.4zm-.646-.79l.383-.434a8.74 8.74 0 01-.383.434z"
        fill={`url(#${grad})`}
      />
      <path
        d="M22.027 20.063l-1.691 1.649c-.314.306-.595.586-.816.833-.145.161-.289.34-.408.535l-.017-.017s-.051-.042-.06-.06a3.224 3.224 0 00-1.02-.654c-.017 0-.042-.017-.085-.034l-.255-.093a.492.492 0 01-.17-.816c.748-.731 1.641-1.598 2.066-1.777.382-.153.79-.204 1.19-.153.366.051.706.238 1.267.587zM24.92 28.765a3.25 3.25 0 01.595.756c.093.17.17.349.314.714a.46.46 0 00.748.145l.06-.051c.748-.731 1.64-1.598 1.819-2.023.161-.374.212-.774.153-1.165-.051-.357-.238-.688-.595-1.24l-1.692 1.657c-.314.314-.612.595-.875.816a4.807 4.807 0 01-.519.382l-.008.009z"
        fill="#fff"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M25.642 26.873l3.867-3.817c.561-.544.842-.824.986-1.164.145-.349.145-.731.145-1.505v-.365c0-1.19 0-1.785-.374-2.15-.374-.366-.986-.366-2.202-.366h-.374c-.79 0-1.19 0-1.538.144-.357.145-.638.417-1.19.97l-3.885 3.799c-.654.637-1.062 1.037-1.215 1.42a.91.91 0 00-.077.365c0 .518.434.943 1.292 1.785l.12.11 1.35-1.351a.498.498 0 01.706 0 .477.477 0 010 .688l-1.36 1.352.094.085c.858.841 1.292 1.258 1.827 1.258.12 0 .23-.017.349-.06.4-.144.807-.544 1.479-1.198zm1.81-4.48a1.314 1.314 0 01-1.827 0 1.247 1.247 0 010-1.785 1.314 1.314 0 011.827 0 1.247 1.247 0 010 1.785z"
        fill="#fff"
      />
      <defs>
        <radialGradient
          id={grad}
          cx={0}
          cy={0}
          r={1}
          gradientUnits="userSpaceOnUse"
          gradientTransform="rotate(90 .047 24.03) scale(17)"
        >
          <stop stopColor="#9893FF" />
          <stop offset={1} stopColor="#635BFF" />
        </radialGradient>
      </defs>
    </svg>
  );
}

export function FormBoldLogo({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("size-full rounded-lg", className)}
      {...props}
    >
      <path fill="#5750F1" d="M0 0H48V48H0z" />
      <path
        d="M39 9v30H20.575v-6.097h12.732v-5.935H20.575v-5.855h12.732v-5.855H14.774V39H9V9h30z"
        fill="#fff"
      />
    </svg>
  );
}

export function PimjoLogo({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("size-full rounded-xl", className)}
      {...props}
    >
      <path
        d="M0 53.333C0 23.878 23.878 0 53.333 0h93.334C176.122 0 200 23.878 200 53.333v93.334C200 176.122 176.122 200 146.667 200H53.333C23.878 200 0 176.122 0 146.667V53.333z"
        fill="#fff"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M145.333 89.202c0 23.564-19.102 42.666-42.666 42.666a42.564 42.564 0 01-15.205-2.788l-21.655 24.592c-2.021 2.295-5.807.865-5.807-2.192V89.202c0-23.564 19.103-42.667 42.667-42.667s42.666 19.103 42.666 42.667zm-22.655 0c0 11.052-8.959 20.011-20.011 20.011s-20.011-8.959-20.011-20.011 8.959-20.011 20.011-20.011 20.011 8.959 20.011 20.01z"
        fill="#725CFF"
      />
    </svg>
  );
}
