
import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { removeUserFromFeed } from "../utils/feedSlice";

const UserCard = ({ user }) => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);

    if (!user) return null;

    const {
        _id,
        firstName,
        lastName,
        photoUrl,
        age,
        gender,
        about,
        skills,
    } = user;

    const handleInterested = async (status) => {
        if (loading) return;

        setLoading(true);

        try {
            await axios.post(
                `${import.meta.env.VITE_API_URL}/request/send/${status}/${_id}`,
                {},
                { withCredentials: true }
            );

            // Remove user from Redux feed after successful API response
            dispatch(removeUserFromFeed(_id));
        } catch (err) {
            console.error(
                err.response?.data?.message || "Something went wrong."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card w-full max-w-xs overflow-hidden rounded-2xl border border-base-300 bg-base-100 py-7 shadow-lg">
            {/* Profile Image */}
            <figure className="relative h-52 bg-base-200">
                <img
                    src={photoUrl}
                    alt={`${firstName} ${lastName}`}
                    className="h-full w-full object-cover"
                />

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-3 pt-10 text-white">
                    <h2 className="text-xl font-bold">
                        {firstName} {lastName}
                        {age != null && `, ${age}`}
                    </h2>

                    {gender && (
                        <p className="text-xs capitalize text-white/80">
                            {gender}
                        </p>
                    )}
                </div>
            </figure>

            {/* Profile Details */}
            <div className="card-body gap-3 p-4">
                {/* About */}
                <div>
                    <h3 className="mb-1 text-xs font-bold uppercase tracking-wide text-base-content/60">
                        About me
                    </h3>

                    <p className="line-clamp-2 text-sm leading-relaxed">
                        {about || "No introduction added yet."}
                    </p>
                </div>

                {/* Skills */}
                {skills?.length > 0 && (
                    <div>
                        <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-base-content/60">
                            Skills & Interests
                        </h3>

                        <div className="flex flex-wrap gap-1.5">
                            {skills.map((skill) => (
                                <span
                                    key={skill}
                                    className="badge badge-primary badge-outline badge-sm"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                {/* Action Buttons */}
                <div className="mt-1 flex justify-center gap-5">
                    {/* Ignore / Pass */}
                    <button
                        type="button"
                        aria-label="Pass"
                        title="Pass"
                        disabled={loading}
                        onClick={() => handleInterested("ignored")}
                        className="btn btn-circle btn-outline btn-error btn-md"
                    >
                        {loading ? (
                            <span className="loading loading-spinner loading-sm" />
                        ) : (
                            "✕"
                        )}
                    </button>

                    {/* Interested */}
                    <button
                        type="button"
                        aria-label="Interested"
                        title="Interested"
                        disabled={loading}
                        onClick={() => handleInterested("interested")}
                        className="btn btn-circle btn-primary btn-md"
                    >
                        {loading ? (
                            <span className="loading loading-spinner loading-sm" />
                        ) : (
                            "♥"
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default UserCard;
