import FormField from "./FormField";
import LinkInputGroup from "./LinkInputGroup";

export default function TouringApplicationFields({
  formData,
  handleChange,
  setFormData,
  errors = {},
}) {
  return (
    <div className="space-y-10">
      {/* Section introduction */}
      <div className="border-b border-white/10 pb-5">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E58AA8]">
          Section 02
        </span>

        <h3 className="mt-2 text-xl font-black uppercase tracking-wide text-white sm:text-2xl">
          Touring & Booking Details
        </h3>

        <p className="mt-2 text-sm leading-6 text-white/50">
          Tell us about your live performance experience, touring history and
          the regions where your band would like to perform.
        </p>
      </div>

      {/* Touring experience */}
      <FormField
        label="Touring & Live Performance Experience"
        name="touringExperience"
        value={formData.touringExperience}
        onChange={handleChange}
        placeholder="Tell us about your previous gigs, tours, festivals and live experience..."
        helperText="Describe your band's live experience, previous tours, notable performances and experience working with promoters."
        multiline
        rows={5}
        error={errors.touringExperience}
      />

      {/* Preferred regions */}
      <FormField
        label="Preferred Touring Regions"
        name="preferredRegions"
        value={formData.preferredRegions}
        onChange={handleChange}
        placeholder="Example: India, South Asia, Europe, Southeast Asia..."
        helperText="Mention the countries or regions where your band is interested in performing. This helps DXM understand your touring goals."
        multiline
        rows={3}
        error={errors.preferredRegions}
      />

      {/* Live video */}
      <div className="space-y-3">
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wide text-white">
            Live Performance Video
          </h4>

          <p className="mt-2 text-xs leading-5 text-white/45">
            Share a video demonstrating your band&apos;s live performance. YouTube,
            Vimeo or other accessible video links are accepted.
          </p>
        </div>

        <FormField
          label="Live Video URL"
          name="liveVideoLink"
          type="url"
          value={formData.liveVideoLink}
          onChange={handleChange}
          placeholder="https://youtube.com/watch?v=..."
          helperText="A live performance recording helps us evaluate your stage presence and performance quality."
          error={errors.liveVideoLink}
        />
      </div>
    </div>
  );
}
