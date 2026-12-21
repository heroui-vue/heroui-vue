import { describe, expect, test } from "vitest";
import { reactive, nextTick } from "vue";
import { useSwitch, type UseSwitchProps } from "@heroui-vue/switch";
import { renderHook } from "vitest-browser-react";
import { useSwitch as useSwitchReact } from "@heroui/react";

describe("useSwitch", async () => {
  const { thumbProps, wrapperProps, baseProps } = useSwitch({ defaultSelected: true });
  const r = await renderHook(() => useSwitchReact({ defaultSelected: true }));
  const heroui = r.result.current;
  test("thumbProps className", () => {
    expect(thumbProps.value.class).toBe(heroui.getThumbProps().className);
  });
  test("wrapperProps className", () => {
    expect(wrapperProps.value.class).toBe(heroui.getWrapperProps().className);
  });
  test("baseProps className", () => {
    expect(baseProps.value.class).toBe(heroui.getBaseProps().className);
  });
  test("modelValue synchronizes isSelected", async () => {
    const props = reactive<UseSwitchProps>({ modelValue: false });
    const { isSelected } = useSwitch(props);

    props.modelValue = true;
    await nextTick();

    expect(isSelected.value).toBe(true);
  });
  test("isSelected takes precedence over defaultSelected", () => {
    const { isSelected } = useSwitch({
      modelValue: false,
      defaultSelected: true,
    });

    expect(isSelected.value).toBe(false);
  });
  test("uncontrolled switch updates on change", async () => {
    const { isSelected, inputProps } = useSwitch({ defaultSelected: false });
    const event = { target: { checked: true } } as unknown as Event;

    inputProps.value.onChange?.(event);
    await nextTick();

    expect(isSelected.value).toBe(true);
  });
});
