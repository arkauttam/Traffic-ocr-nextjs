import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UploadedVideo {
  id: string;
  name: string;
  url: string;
}

interface VideoState {
  videos: UploadedVideo[];
}

const initialState: VideoState = { videos: [] };

const videoSlice = createSlice({
  name: "video",
  initialState,
  reducers: {
    addVideo: (state, action: PayloadAction<UploadedVideo>) => {
      state.videos.push(action.payload);
    },
  },
});

export const { addVideo } = videoSlice.actions;
export default videoSlice.reducer;
