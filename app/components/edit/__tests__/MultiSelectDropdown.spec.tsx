import React from "react";
import { expect } from "chai";
import { shallow } from "enzyme";
import MultiSelectDropdown from "../MultiSelectDropdown";

describe("MultiSelectDropdown API routes", () => {
  const originalFetch = globalThis.fetch;
  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  ["categories", "eligibilities"].forEach((route) => {
    it(`loads ${route} from Go while preserving its response key`, async () => {
      let requested: RequestInfo | URL | undefined;
      const item = { id: 1, name: "Food" };
      globalThis.fetch = ((url: RequestInfo | URL) => {
        requested = url;
        return Promise.resolve({
          ok: true,
          headers: { get: () => null },
          json: () => Promise.resolve({ [route]: [item] }),
        } as unknown as Response);
      }) as typeof fetch;
      const wrapper = shallow(
        <MultiSelectDropdown
          optionsRoute={route}
          optionsPath={`/api/v2/${route}`}
          label="Options"
          handleSelectChange={() => undefined}
        />
      );
      await new Promise((resolve) => {
        setTimeout(resolve, 0);
      });
      expect(requested).to.equal(`/api/v2/${route}`);
      expect(wrapper.state("options")).to.deep.equal([
        { label: "Food", value: item },
      ]);
    });
  });
});
