<script lang="ts">
    import { onMount } from 'svelte';
    import { goto } from '$app/navigation';
    import { SECOND_CONDITION } from '$lib/studyConfig';

    const VIDEO_ID = 'wFLcgyYvIUY'; // forest video
    const VIDEO_DURATION_MS = 5 * 60 * 1000;
    const NEXT_PAGE = `/introductions_routes/task-${SECOND_CONDITION}_intro-route`;

    const VIDEO_SRC =
        `https://www.youtube.com/embed/${VIDEO_ID}` +
        '?autoplay=1&controls=0&disablekb=1&rel=0&iv_load_policy=3';

    onMount(() => {
        const deadline = Date.now() + VIDEO_DURATION_MS;

        const intervalId = setInterval(() => {
            if (Date.now() >= deadline) {
                clearInterval(intervalId);
                goto(NEXT_PAGE);
            }
        }, 250);

        return () => clearInterval(intervalId);
    });
</script>
<style>
    iframe {
        position:fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        border: 0;
        pointer-events: none;
    }
</style>

<h1>Video</h1>

<div>

    <iframe
        title="youtube_iframe"
        src={VIDEO_SRC}
        allow="autoplay; picture-in-picture"
        allowfullscreen
    >
    </iframe>

</div>
