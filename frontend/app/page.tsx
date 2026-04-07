"use client";
import { useState } from "react";
import axios from "axios";

export default function Home() {

  const [step, setStep] = useState<number>(1);

  const [formData, setFormData] = useState<any>({
    eventName: "",
    eventType: "",
    date: "",
    location: "",
    venue: "",
    category: "",
    details: {}
  });

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-5">Requirement Form</h1>

      {/* STEP 1 */}
      {step === 1 && (
        <div className="space-y-3">

          <input
            className="border p-2 w-full"
            placeholder="Event Name"
            onChange={(e) => setFormData({...formData, eventName: e.target.value})}
          />

          <input
            className="border p-2 w-full"
            placeholder="Event Type"
            onChange={(e) => setFormData({...formData, eventType: e.target.value})}
          />

          <input
            className="border p-2 w-full"
            placeholder="Date"
            onChange={(e) => setFormData({...formData, date: e.target.value})}
          />

          <input
            className="border p-2 w-full"
            placeholder="Location"
            onChange={(e) => setFormData({...formData, location: e.target.value})}
          />

          <input
            className="border p-2 w-full"
            placeholder="Venue (optional)"
            onChange={(e) => setFormData({...formData, venue: e.target.value})}
          />

          <select
            className="border p-2 w-full"
            onChange={(e) => setFormData({...formData, category: e.target.value})}
          >
            <option value="">Select Category</option>
            <option value="planner">Event Planner</option>
            <option value="performer">Performer</option>
            <option value="crew">Crew</option>
          </select>

          <button
            className="bg-blue-500 text-white px-4 py-2"
            onClick={() => setStep(2)}
          >
            Next
          </button>

        </div>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <div className="space-y-3">

          {/* PLANNER */}
          {formData.category === "planner" && (
            <>
              <input
                className="border p-2 w-full"
                placeholder="Budget"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    details: { ...formData.details, budget: e.target.value }
                  })
                }
              />

              <input
                className="border p-2 w-full"
                placeholder="Guest Count"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    details: { ...formData.details, guestCount: e.target.value }
                  })
                }
              />
            </>
          )}

          {/* PERFORMER */}
          {formData.category === "performer" && (
            <>
              <input
                className="border p-2 w-full"
                placeholder="Performance Type"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    details: { ...formData.details, performanceType: e.target.value }
                  })
                }
              />

              <input
                className="border p-2 w-full"
                placeholder="Duration"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    details: { ...formData.details, duration: e.target.value }
                  })
                }
              />
            </>
          )}

          {/* CREW */}
          {formData.category === "crew" && (
            <>
              <input
                className="border p-2 w-full"
                placeholder="Role"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    details: { ...formData.details, role: e.target.value }
                  })
                }
              />

              <input
                className="border p-2 w-full"
                placeholder="Number of People"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    details: { ...formData.details, people: e.target.value }
                  })
                }
              />
            </>
          )}

          <button
            className="bg-green-500 text-white px-4 py-2"
           onClick={async () => {
  console.log("Submitting:", formData);

  try {
    const res = await axios.post("http://127.0.0.1:5000/api/create", formData);
    console.log("Success:", res.data);
    alert("Saved to DB ✅");
  } catch (err) {
    console.error("FULL ERROR:", err);
    alert("Error saving ❌");
  }
}}
          >
            Submit
          </button>

        </div>
      )}

    </div>
  );
}
