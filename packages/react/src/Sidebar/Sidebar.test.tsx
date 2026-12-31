import { Sidebar } from "@parfait-ui/react";
import { render, screen, waitFor, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

test("marks the page you are on, and closes", async () => {
  const onOpenChange = vi.fn();
  render(
    <Sidebar
      aria-label="Main"
      title="Acme"
      onOpenChange={onOpenChange}
      items={[
        { label: "Home", href: "/", icon: <svg />, isCurrent: true },
        { title: "Work", items: [{ label: "Projects", href: "/projects", icon: <svg /> }] },
      ]}
    >
      Page
    </Sidebar>,
  );
  expect(screen.getByRole("link", { name: "Home" }).getAttribute("aria-current")).toBe("page");
  expect(screen.getByRole("link", { name: "Projects" }).getAttribute("aria-current")).toBeNull();
  await userEvent.click(screen.getAllByRole("button", { name: /sidebar|menu/i })[0]!);
  expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
});

test("its name and footer are in the navigation, for people who go from landmark to landmark", () => {
  render(
    <Sidebar aria-label="Main" header="Acme" footer="Signed in as Ana" items={[{ label: "Home", href: "/", icon: <svg /> }]}>
      Page
    </Sidebar>,
  );
  const sidebar = within(screen.getByRole("navigation", { name: "Main" }));
  sidebar.getByText("Acme");
  sidebar.getByText("Signed in as Ana");
  sidebar.getByRole("link", { name: "Home" });
});

test("on a phone, it opens over the page and closes once a link is followed", async () => {
  const phone = vi
    .spyOn(window, "matchMedia")
    .mockImplementation((media) => ({ media, matches: false, addEventListener() {}, removeEventListener() {} }) as unknown as MediaQueryList);
  const stay = (event: Event) => event.preventDefault();
  document.addEventListener("click", stay, true);
  render(
    <Sidebar aria-label="Main" title="Acme" items={[{ label: "Home", href: "/", icon: <svg /> }]}>
      Page
    </Sidebar>,
  );
  expect(screen.queryByRole("link", { name: "Home" })).toBeNull();
  await userEvent.click(screen.getByRole("button", { name: /sidebar|menu/i }));
  await userEvent.click(await screen.findByRole("link", { name: "Home" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  document.removeEventListener("click", stay, true);
  phone.mockRestore();
});
