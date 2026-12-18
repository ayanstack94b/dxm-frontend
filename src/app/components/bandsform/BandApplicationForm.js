"use client";

import { useState } from "react";
import { Loader2, Send, AlertCircle } from "lucide-react";

import FormField from "./FormField";
import LinkInputGroup from "./LinkInputGroup";
import TouringApplicationFields from "./TouringApplicationFields";
import RecordLabelApplicationFields from "./RecordLabelApplicationFields";
import ApplicationSuccess from "./ApplicationSuccess";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const initialFormData = {
  bandName: "",
  city: "",
  country: "",
  genres: "",
  contactPerson: "",
  officialEmail: "",
  instagramUrl: "",
  introduction: "",
  epkLink: "",
  musicLinks: [],
  albumLinks: [],
  logoLink: "",
  socialLinks: [],
  liveVideoLink: "",
  touringExperience: "",
  preferredRegions: "",
  releaseStatus: "",
  discography: "",
  upcomingReleases: "",
  partnershipGoals: "",
  additionalRequirements: "",
};

const isValidUrl = (value) => {
  if (!value) return false;

  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
};

export default function BandApplicationForm({ applicationType }) {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const updateLinks = (name, updatedLinks) => {
    setFormData((prev) => ({
      ...prev,
      [name]: updatedLinks,
    }));

    setErrors((prev) => {
      const updatedErrors = { ...prev };

      Object.keys(updatedErrors).forEach((key) => {
        if (key.startsWith(`${name}.`)) {
          delete updatedErrors[key];
        }
      });

      return updatedErrors;
    });
  };

  const validateForm = () => {
    const newErrors = {};

    const requiredFields = [
      "bandName",
      "city",
      "country",
      "genres",
      "contactPerson",
      "officialEmail",
      "instagramUrl",
      "introduction",
      "epkLink",
      "logoLink",
    ];

    requiredFields.forEach((field) => {
      if (!String(formData[field] || "").trim()) {
        newErrors[field] = "This field is required.";
      }
    });

    if (
      formData.officialEmail &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.officialEmail)
    ) {
      newErrors.officialEmail = "Enter a valid email address.";
    }

    if (
      formData.instagramUrl &&
      (!isValidUrl(formData.instagramUrl) ||
        !/instagram\.com/i.test(formData.instagramUrl))
    ) {
      newErrors.instagramUrl = "Enter a valid Instagram profile URL.";
    }

    ["epkLink", "logoLink", "liveVideoLink"].forEach((field) => {
      if (formData[field] && !isValidUrl(formData[field])) {
        newErrors[field] = "Enter a valid URL beginning with https://.";
      }
    });

    // At least one complete music link is required.
    const validMusicLinks = formData.musicLinks.filter(
      (link) => link.label.trim() && isValidUrl(link.url),
    );

    if (validMusicLinks.length === 0) {
      newErrors.musicLinks =
        "Add at least one music link with a platform name and valid URL.";
    }

    // Validate partially completed link entries.
    ["musicLinks", "albumLinks", "socialLinks"].forEach((field) => {
      formData[field].forEach((link, index) => {
        const hasLabel = Boolean(link.label.trim());
        const hasUrl = Boolean(link.url.trim());

        if (hasLabel && !hasUrl) {
          newErrors[`${field}.${index}.url`] = "Add the URL for this link.";
        } else if (!hasLabel && hasUrl) {
          newErrors[`${field}.${index}.url`] = "Add a platform or link name.";
        } else if (hasUrl && !isValidUrl(link.url)) {
          newErrors[`${field}.${index}.url`] = "Enter a valid URL.";
        }
      });
    });

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

    const handleSubmit = async (event) => {
      event.preventDefault();

      setFormError("");

      if (!validateForm()) {
        setFormError("Please review the highlighted fields before submitting.");
        return;
      }

      if (!API_URL) {
        setFormError(
          "The application API is not configured. Please contact DXM.",
        );
        return;
      }

      const validLinks = (links) =>
        links.filter((link) => link.label.trim() && link.url.trim());

      const payload = {
        applicationType:
          applicationType === "touring" ? "touring_booking" : "demo_submission",

        bandName: formData.bandName.trim(),
        city: formData.city.trim(),
        country: formData.country.trim(),
        genres: formData.genres.trim(),
        contactPerson: formData.contactPerson.trim(),
        officialEmail: formData.officialEmail.trim(),
        instagramUrl: formData.instagramUrl.trim(),
        introduction: formData.introduction.trim(),
        epkLink: formData.epkLink.trim(),
        logoLink: formData.logoLink.trim(),
        musicLinks: validLinks(formData.musicLinks),
        albumLinks: validLinks(formData.albumLinks),
        socialLinks: validLinks(formData.socialLinks),
        liveVideoLink: formData.liveVideoLink.trim(),
        additionalRequirements: formData.additionalRequirements.trim(),
      };

      if (applicationType === "touring") {
        payload.touringExperience = formData.touringExperience.trim();
        payload.preferredRegions = formData.preferredRegions
          .split(",")
          .map((region) => region.trim())
          .filter(Boolean);
      } else {
        payload.releaseStatus = formData.releaseStatus.trim();
        payload.discography = formData.discography.trim();
        payload.upcomingReleases = formData.upcomingReleases.trim();
        payload.partnershipGoals = formData.partnershipGoals.trim();
      }

      try {
        setIsSubmitting(true);

        const response = await fetch(`${API_URL}/band-applications`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });

        const result = await response.json().catch(() => ({}));

        if (!response.ok) {
          throw new Error(
            result.message ||
              result.error ||
              "Your application could not be submitted. Please try again.",
          );
        }

        setIsSubmitted(true);
        setFormData(initialFormData);
        setErrors({});
      } catch (error) {
        setFormError(error.message || "Something went wrong. Please try again.");
      } finally {
        setIsSubmitting(false);
      }
    };

  if (isSubmitted) {
    return (
      <ApplicationSuccess
        applicationType={applicationType}
        onSubmitAnother={() => {
          setIsSubmitted(false);
          setFormData(initialFormData);
          setErrors({});
          setFormError("");
        }}
      />
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-10 rounded-2xl border border-white/10 bg-white/[0.035] p-5 shadow-[0_20px_80px_rgba(0,0,0,0.3)] backdrop-blur-2xl sm:p-8 lg:p-10"
    >
      {/* Form heading */}
      <div className="border-b border-white/10 pb-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E58AA8]">
            Application Form
          </span>

          <span className="inline-flex items-center gap-2 rounded-full border border-[#C2184B]/30 bg-[#641B32]/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#E58AA8]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C2184B]" />
            {applicationType === "touring"
              ? "Touring Application"
              : "Record Label Application"}
          </span>
        </div>

        <h3 className="mt-4 text-2xl font-black uppercase tracking-tight text-white sm:text-3xl lg:text-4xl">
          {applicationType === "touring" ? "Touring & Booking" : "Record Label"}
          <span className="mt-1 block text-white/45">Application</span>
        </h3>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-white/50">
          {applicationType === "touring"
            ? "Apply for live bookings, touring opportunities and performance collaborations with DXM India."
            : "Submit your music for consideration and explore potential record label partnerships with DXM India."}
        </p>

        <p className="mt-3 text-xs text-white/35">
          Fields marked with * are required.
        </p>
      </div>

      {/* Common band information */}
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <FormField
            label="Band Name"
            name="bandName"
            value={formData.bandName}
            onChange={handleChange}
            placeholder="Your band's official name"
            helperText="Enter the name your band performs and releases music under."
            required
            error={errors.bandName}
          />

          <FormField
            label="Genres"
            name="genres"
            value={formData.genres}
            onChange={handleChange}
            placeholder="Deathcore, Metalcore, Black Metal..."
            helperText="List your primary and secondary genres."
            required
            error={errors.genres}
          />

          <FormField
            label="City"
            name="city"
            value={formData.city}
            onChange={handleChange}
            placeholder="Your band's home city"
            required
            error={errors.city}
          />

          <FormField
            label="Country"
            name="country"
            value={formData.country}
            onChange={handleChange}
            placeholder="Your band's home country"
            required
            error={errors.country}
          />
        </div>

        <FormField
          label="Band Introduction"
          name="introduction"
          value={formData.introduction}
          onChange={handleChange}
          placeholder="Tell us about your band, its history and musical direction..."
          helperText="Give us a concise introduction to your band, its sound, history and current lineup."
          multiline
          rows={5}
          required
          error={errors.introduction}
        />
      </div>

      {/* Contact information */}
      <div className="space-y-6 border-t border-white/10 pt-8">
        <div>
          <h4 className="text-lg font-black uppercase text-white">
            Contact Information
          </h4>
          <p className="mt-2 text-xs leading-5 text-white/45">
            Provide contact details for the person authorised to communicate
            with DXM on behalf of the band.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <FormField
            label="Contact Person"
            name="contactPerson"
            value={formData.contactPerson}
            onChange={handleChange}
            placeholder="Full name"
            required
            error={errors.contactPerson}
          />

          <FormField
            label="Official Email"
            name="officialEmail"
            type="email"
            value={formData.officialEmail}
            onChange={handleChange}
            placeholder="band@example.com"
            required
            error={errors.officialEmail}
          />

          <div className="sm:col-span-2">
            <FormField
              label="Instagram Profile"
              name="instagramUrl"
              type="url"
              value={formData.instagramUrl}
              onChange={handleChange}
              placeholder="https://www.instagram.com/yourband/"
              helperText="Enter your band's actual Instagram profile URL, not just instagram.com."
              required
              error={errors.instagramUrl}
            />
          </div>
        </div>
      </div>

      {/* Music and promotional materials */}
      <div className="space-y-8 border-t border-white/10 pt-8">
        <div>
          <h4 className="text-lg font-black uppercase text-white">
            Music & Promotional Materials
          </h4>
          <p className="mt-2 text-xs leading-5 text-white/45">
            Share accessible links to your press kit, music, band logo and
            online presence. DXM does not accept file uploads through this form.
          </p>
        </div>

        <FormField
          label="Electronic Press Kit (EPK)"
          name="epkLink"
          type="url"
          value={formData.epkLink}
          onChange={handleChange}
          placeholder="https://yourband.com/epk"
          helperText="Share a link to your EPK containing your biography, photographs, achievements and other press materials."
          required
          error={errors.epkLink}
        />

        <FormField
          label="Band Logo Link"
          name="logoLink"
          type="url"
          value={formData.logoLink}
          onChange={handleChange}
          placeholder="https://example.com/band-logo.png"
          helperText="Provide a publicly accessible link to your band's logo. Use a direct image link or a shareable cloud-storage link."
          required
          error={errors.logoLink}
        />

        <LinkInputGroup
          title="Music Links"
          description="Share at least one accessible link to your music. Spotify, Bandcamp, SoundCloud, YouTube and other platforms are accepted."
          name="musicLinks"
          links={formData.musicLinks}
          onChange={(links) => updateLinks("musicLinks", links)}
          required
          maxLinks={10}
          errors={errors}
          labelPlaceholder="Spotify, Bandcamp, SoundCloud..."
        />

        <LinkInputGroup
          title="Social Media Links"
          description="Add other official band profiles, such as Facebook, YouTube, TikTok or your website. Optional."
          name="socialLinks"
          links={formData.socialLinks}
          onChange={(links) => updateLinks("socialLinks", links)}
          maxLinks={10}
          errors={errors}
          labelPlaceholder="Facebook, YouTube, Website..."
        />
      </div>

      {/* Application-specific fields */}
      <div className="border-t border-white/10 pt-8">
        {applicationType === "touring" ? (
          <TouringApplicationFields
            formData={formData}
            handleChange={handleChange}
            setFormData={setFormData}
            errors={errors}
          />
        ) : (
          <RecordLabelApplicationFields
            formData={formData}
            handleChange={handleChange}
            setFormData={setFormData}
            errors={errors}
          />
        )}
      </div>

      {/* Additional information */}
      <div className="border-t border-white/10 pt-8">
        <FormField
          label="Additional Information"
          name="additionalRequirements"
          value={formData.additionalRequirements}
          onChange={handleChange}
          placeholder="Anything else you would like DXM to know..."
          helperText="Share any additional requirements, relevant information or questions that were not covered above. Optional."
          multiline
          rows={4}
          error={errors.additionalRequirements}
        />
      </div>

      {/* Submission error */}
      {formError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/[0.07] p-4 text-sm text-red-300"
        >
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <p>{formError}</p>
        </div>
      )}

      {/* Submit */}
      <div className="border-t border-white/10 pt-8">
        <p className="mb-5 text-xs leading-5 text-white/40">
          By submitting this form, you confirm that the information and links
          provided are accurate and that DXM India may contact you regarding
          this application.
        </p>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#641B32] to-[#C2184B] px-6 py-4 text-sm font-black uppercase tracking-[0.12em] text-white shadow-[0_8px_30px_rgba(194,24,75,0.2)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_8px_40px_rgba(194,24,75,0.3)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Submitting Application...
            </>
          ) : (
            <>
              <Send size={17} />
              Submit Application
            </>
          )}
        </button>
      </div>
    </form>
  );
}
