import { useContext, useState } from "react";
import { AuthContext } from "../Providers/AuthContext";
import MyContainer from "../Components/MyContainer";
import avatarImg from "../assets/man.png";
import { updateProfile } from "firebase/auth"; // ✅ import from Firebase
import { toast } from "react-toastify";

const Profile = () => {
  const { user, setUser } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("");
  const [photoURL, setPhotoURL] = useState("");

  const profileImage =
    user?.photoURL && user.photoURL.trim() !== "" ? user.photoURL : avatarImg;

  //Handle Update
  const handleUpdateProfile = async () => {
    setIsEditing(true);
    if (!user) return;
    try {
      await updateProfile(user, {
        displayName: name,
        photoURL: photoURL,
      });
      toast.success("Profile updated successfully!");
      setUser(user);
      setIsEditing(false);
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error("Failed to update profile. Please try again.");
    }
  };

  return (
    <MyContainer>
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
        <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-sm text-center">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">My Profile</h2>

          <img
            src={profileImage}
            alt="User"
            className="w-28 h-28 rounded-full mx-auto mb-4 border-4 border-blue-400 object-cover"
          />

          {!isEditing ? (
            <>
              <div className="text-gray-700">
                <p className="text-lg font-medium mb-1">
                  <span className="font-semibold">Name:</span>{" "}
                  {user?.displayName || "N/A"}
                </p>
                <p className="text-lg font-medium">
                  <span className="font-semibold">Email:</span>{" "}
                  {user?.email || "N/A"}
                </p>
              </div>

              <button
                className="mt-6 px-5 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-medium shadow-md transition cursor-pointer"
                onClick={() => setIsEditing(true)}
              >
                Update Profile
              </button>
            </>
          ) : (
            <>
              {/* Update Form */}
              <div className="space-y-3 text-left">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Display Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full mt-1 border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Photo URL
                  </label>
                  <input
                    type="text"
                    value={photoURL}
                    onChange={(e) => setPhotoURL(e.target.value)}
                    className="w-full mt-1 border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    placeholder="Enter photo URL"
                  />
                </div>
              </div>

              <div className="flex justify-between mt-6">
                <button
                  onClick={handleUpdateProfile}
                  className="px-5 py-2 bg-green-500 hover:bg-green-600 text-white rounded-xl font-medium shadow-md transition cursor-pointer"
                >
                  Save Changes
                </button>

                <button
                  onClick={() => setIsEditing(false)}
                  className="px-5 py-2 bg-gray-400 hover:bg-gray-500 text-white rounded-xl font-medium shadow-md transition cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </MyContainer>
  );
};

export default Profile;
