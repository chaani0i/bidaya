"use client";
import React, { useState } from "react";
import { Modal } from "../ui/modal";
import { useModal } from "@/hooks/useModal";
// import Button from "../ui/button/Button";


interface ComponentCardProps {
    title: string;
    children: React.ReactNode;
    className?: string; // Additional custom classes for styling
    desc?: string; // Description text
}


const TeamModal: React.FC<ComponentCardProps> = ({
    title,
    children,
    className = "",
    desc = "",
}) => {
    const { isOpen, openModal, closeModal } = useModal();
    const [eventTitle, setEventTitle] = useState("");

    const [eventLevel, setEventLevel] = useState("");

    const [showInput, setShowInput] = useState(false);
    // const [role, setRole] = useState('');
  
    const handleAddRoleClick = () => {
      setShowInput(true);
    };
  
    // const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    //     setRole(e.target.value);
        
    // };

    const calendarsEvents = {
        Danger: "danger",
        Success: "success",
        Primary: "primary",
        Warning: "warning",
    };



    const handleAddOrUpdateEvent = () => {

        closeModal();

    };


    return (
        <div
            className={`rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] ${className}`}
        >
            {/* Card Header */}
            <div className="px-6 py-5">
                <h3 className="text-base font-medium mr-1 text-gray-800 dark:text-white/90">
                    {title}
                    <button
                        onClick={openModal}
                        className="flex w-full ml-1.5 items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200 lg:inline-flex lg:w-auto"
                    >
                        Add New Member
                    </button>
                </h3>
                <Modal
                    isOpen={isOpen}
                    onClose={closeModal}
                    className="max-w-[700px] p-6 lg:p-10"
                >
                    <div className="flex flex-col px-2 overflow-y-auto custom-scrollbar">
                        <div>
                            <h5 className="mb-2 font-semibold text-gray-800 modal-title text-theme-xl dark:text-white/90 lg:text-2xl">
                                Add Team Member
                            </h5>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                Plan your next big moment: schedule or edit an event to stay on
                                track
                            </p>
                        </div>
                        <div className="mt-8">
                            <div>
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                        Enter member name
                                    </label>
                                    <input
                                        id="event-title"
                                        type="text"
                                        value={eventTitle}
                                        onChange={(e) => setEventTitle(e.target.value)}
                                        className="dark:bg-dark-900 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                                    />
                                </div>
                            </div>
                            <div>


                                <div className="mt-6">
                                    <label className="block mb-4 text-sm font-medium text-gray-700 dark:text-gray-400">
                                        Choose Role
                                    </label>
                                    <div className="flex flex-wrap items-center gap-4 sm:gap-5">
                                        {Object.entries(calendarsEvents).map(([key, value]) => (
                                            <div key={key} className="n-chk">
                                                <div
                                                    className={`form-check form-check-${value} form-check-inline`}
                                                >
                                                    <label
                                                        className="flex items-center text-sm text-gray-700 form-check-label dark:text-gray-400"
                                                        htmlFor={`modal${key}`}
                                                    >
                                                        <span className="relative">
                                                            <input
                                                                className="sr-only form-check-input"
                                                                type="radio"
                                                                name="event-level"
                                                                value={key}
                                                                id={`modal${key}`}
                                                                checked={eventLevel === key}
                                                                onChange={() => setEventLevel(key)}
                                                            />
                                                            <span className="flex items-center justify-center w-5 h-5 mr-2 border border-gray-300 rounded-full box dark:border-gray-700">
                                                                <span
                                                                    className={`h-2 w-2 rounded-full bg-white ${eventLevel === key ? "block" : "hidden"
                                                                        }`}
                                                                ></span>
                                                            </span>
                                                        </span>
                                                        {key}
                                                    </label>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <button
        onClick={handleAddRoleClick}
        className="bg-blue-500 text-white px-4 mt-2 py-2 rounded"
      >
        Add Role
      </button>

      {showInput && (
          <input
          id="event-title"
          type="text"
          placeholder="Add role"
          value={eventTitle}
          onChange={(e) => setEventTitle(e.target.value)}
          className="dark:bg-dark-900 h-11 w-full mt-2 rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
      />
      )}
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 mt-6 modal-footer sm:justify-end">
                            <button
                                onClick={closeModal}
                                type="button"
                                className="flex w-full justify-center rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] sm:w-auto"
                            >
                                Close
                            </button>
                            <button
                                onClick={handleAddOrUpdateEvent}
                                type="button"
                                className="btn btn-success btn-update-event flex w-full justify-center rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600 sm:w-auto"
                            >
                                Save
                            </button>
                        </div>
                    </div>
                </Modal>
                {desc && (
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        {desc}
                    </p>
                )}
            </div>

            {/* Card Body */}
            <div className="p-4 border-t border-gray-100 dark:border-gray-800 sm:p-6">
                <div className="space-y-6">{children}</div>
            </div>
        </div>
    );
};

export default TeamModal;
