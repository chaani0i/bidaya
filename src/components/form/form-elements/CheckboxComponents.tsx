"use client";
import React, { useState } from "react";
import ComponentCard from "../../common/ComponentCard";
import Checkbox from "../input/Checkbox";

export default function CheckboxComponents() {
  const [value, setIsValue] = useState(false);
  const [isCheckedTwo, setIsCheckedTwo] = useState(true);
  const [isCheckedDisabled, setIsCheckedDisabled] = useState(false);
  return (
    <ComponentCard title="Checkbox">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
        <Checkbox value={value} name=""  onChange={() => setIsValue(prev => !prev)} />
          <span className="block text-sm font-medium text-gray-700 dark:text-gray-400">
            Default
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Checkbox
            value={isCheckedTwo}
            onChange={() => setIsCheckedTwo(prev => !prev)}
            label="Checked"
            name=""
          />
        </div>
        <div className="flex items-center gap-3">
          <Checkbox
            value={isCheckedDisabled}
            onChange={() => setIsCheckedDisabled(prev => !prev)}
            disabled
            label="Disabled"
            name=""
          />
        </div>
      </div>
    </ComponentCard>
  );
}
