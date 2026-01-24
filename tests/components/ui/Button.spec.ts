import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import Button from "../../../app/components/ui/Button.vue";

describe("UiButton", () => {
  it("renders correctly with default props", () => {
    const wrapper = mount(Button, {
      slots: {
        default: "Click me",
      },
    });

    expect(wrapper.text()).toBe("Click me");
    // Default solid variant
    expect(wrapper.classes()).toContain("bg-black");
    expect(wrapper.classes()).toContain("text-white");
    // Default md size
    expect(wrapper.classes()).toContain("px-6");
  });

  it("applies block class when block prop is true", () => {
    const wrapper = mount(Button, {
      props: {
        block: true,
      },
    });

    expect(wrapper.classes()).toContain("w-full");
  });

  it("renders outline variant correctly", () => {
    const wrapper = mount(Button, {
      props: {
        variant: "outline",
      },
    });

    expect(wrapper.classes()).toContain("bg-transparent");
    expect(wrapper.classes()).toContain("border-black");
  });
});
