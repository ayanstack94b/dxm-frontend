import FormField from "./FormField";
import LinkInputGroup from "./LinkInputGroup";

export default function RecordLabelApplicationFields({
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
          Record Label Submission
        </h3>

        <p className="mt-2 text-sm leading-6 text-white/50">
          Give us an overview of your band&apos;s releases, current musical direction
          and what you are looking for in a record-label partnership.
        </p>
      </div>

      {/* Release status */}
      <FormField
        label="Current Release Status"
        name="releaseStatus"
        value={formData.releaseStatus}
        onChange={handleChange}
        placeholder="Example: Independent band, unsigned, previously signed..."
        helperText="Tell us your current label or release situation. Mention whether you are independent, signed, unsigned or previously associated with a label."
        multiline
        rows={3}
        error={errors.releaseStatus}
      />

      {/* Discography */}
      <FormField
        label="Discography"
        name="discography"
        value={formData.discography}
        onChange={handleChange}
        placeholder="List your albums, EPs, singles and their release years..."
        helperText="Give us an overview of your released music, including release titles, years and any important details."
        multiline
        rows={5}
        error={errors.discography}
      />

      {/* Album links */}
      <LinkInputGroup
        title="Released Albums & EPs"
        description="Share links to your released albums, EPs or singles. These links help us review your existing catalogue. This section is optional."
        name="albumLinks"
        links={formData.albumLinks}
        onChange={(updatedLinks) =>
          setFormData((prev) => ({
            ...prev,
            albumLinks: updatedLinks,
          }))
        }
        maxLinks={10}
        errors={errors}
        labelPlaceholder="Album / EP / Single name"
        urlPlaceholder="https://open.spotify.com/album/..."
      />

      {/* Upcoming releases */}
      <FormField
        label="Upcoming Releases"
        name="upcomingReleases"
        value={formData.upcomingReleases}
        onChange={handleChange}
        placeholder="Tell us about any upcoming albums, EPs or singles..."
        helperText="Mention planned releases, estimated timelines and whether the music is recorded, mixed or still in production. Leave blank if not applicable."
        multiline
        rows={4}
        error={errors.upcomingReleases}
      />

      {/* Partnership goals */}
      <FormField
        label="Partnership Goals"
        name="partnershipGoals"
        value={formData.partnershipGoals}
        onChange={handleChange}
        placeholder="What are you looking for in a record-label partnership?"
        helperText="Explain what kind of support or collaboration you are seeking, such as distribution, promotion, physical releases or other opportunities."
        multiline
        rows={5}
        error={errors.partnershipGoals}
      />
    </div>
  );
}
