import { useState, useEffect, useCallback } from "react";

interface ViewportSize {
  width: number;
  height: number;
  isPortrait: boolean;
  isLandscape: boolean;
  isMobile: boolean;       // < 640px
  isTablet: boolean;       // 640px - 1024px
  isDesktop: boolean;      // > 1024px
  isSmallPhone: boolean;   // iPhone SE, etc < 375px
  deviceType: "phone" | "tablet" | "desktop";
}

export const useViewportSize = (): ViewportSize => {
  const getSize = useCallback((): ViewportSize => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const isPortrait = height > width;
    
    return {
      width,
      height,
      isPortrait,
      isLandscape: !isPortrait,
      isMobile: width < 640,
      isTablet: width >= 640 && width < 1024,
      isDesktop: width >= 1024,
      isSmallPhone: width < 375,
      deviceType: width < 640 ? "phone" : width < 1024 ? "tablet" : "desktop",
    };
  }, []);

  const [size, setSize] = useState<ViewportSize>(getSize);

  useEffect(() => {
    const handleResize = () => {
      setSize(getSize());
    };

    // Set CSS variable for dynamic viewport height (handles mobile browser chrome)
    const setVH = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty("--vh", `${vh}px`);
    };

    handleResize();
    setVH();

    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);
    window.addEventListener("resize", setVH);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
      window.removeEventListener("resize", setVH);
    };
  }, [getSize]);

  return size;
};

// Calculate optimal grid size based on viewport
export const useOptimalGridSize = (preferredSize: number): number => {
  const { width, height } = useViewportSize();
  
  // Minimum button size for touch targets (44px WCAG minimum, we use 60px for AAC)
  const minButtonSize = 60;
  
  // Available space (accounting for UI chrome)
  const headerHeight = 64;
  const messageBarHeight = 80;
  const categoryTabsHeight = 100;
  const mobileNavHeight = 80;
  const padding = 32;
  
  const availableHeight = height - headerHeight - messageBarHeight - categoryTabsHeight - mobileNavHeight - padding;
  const availableWidth = width - padding;
  
  // Use the smaller dimension to ensure square grid fits
  const availableSize = Math.min(availableWidth, availableHeight);
  
  // Calculate max buttons that fit
  const maxButtons = Math.floor(availableSize / minButtonSize);
  
  // Clamp to valid range and don't exceed preferred
  const optimalSize = Math.min(Math.max(2, maxButtons), preferredSize, 6);
  
  return optimalSize;
};
